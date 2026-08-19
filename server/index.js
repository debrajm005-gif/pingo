import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import bcrypt from 'bcryptjs'
import { MongoClient, ObjectId } from 'mongodb'

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017'
const MONGODB_DB = process.env.MONGODB_DB || 'pingo'
const PORT = process.env.PORT || 4000
const HOST = process.env.HOST || '0.0.0.0'

const client = new MongoClient(MONGODB_URI)

try {
  await client.connect()
} catch (connectError) {
  console.error('Unable to connect to MongoDB. Please set MONGODB_URI and ensure your MongoDB server is reachable.')
  console.error(connectError)
  process.exit(1)
}

const database = client.db(MONGODB_DB)
const usersCollection = database.collection('users')
const statsCollection = database.collection('stats')

await usersCollection.createIndex({ email: 1 }, { unique: true })
await usersCollection.createIndex({ username: 1 }, { unique: true })
await statsCollection.createIndex({ userId: 1 }, { unique: true })

process.on('SIGINT', async () => {
  await client.close()
  process.exit(0)
})

// Helper to wrap async route handlers and forward errors to the error middleware.
const asyncHandler = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next)

const app = express()

// Allow all origins so the Capacitor APK (https://localhost / capacitor://localhost) and
// the Vite dev server (http://localhost:5173) can reach the API.
app.use(cors())

// Parse JSON bodies
app.use(express.json())

// Request logging middleware
app.use((req, res, next) => {
  const start = Date.now()
  res.on('finish', () => {
    const duration = Date.now() - start
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${duration}ms)`)
  })
  next()
})

const safeUserRecord = (user) => ({
  id: user._id.toString(),
  fullName: user.fullName,
  username: user.username,
  email: user.email,
  phone: user.phone,
  bio: user.bio,
  createdAt: user.createdAt,
})

app.get('/', (req, res) => {
  res.json({
    name: 'Pingo Backend',
    status: 'running',
    database: process.env.MONGODB_DB || 'pingo',
endpoints: ['/api/health', '/api/signup', '/api/login', '/api/profile/:id', '/api/recent-chats'],
    note: 'This is the API server. The frontend runs on http://localhost:5173',
  })
})

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

app.post('/api/signup', async (req, res) => {
  const { fullName, username, email, phone, password } = req.body
  if (!fullName || !username || !email || !password) {
    return res
      .status(400)
      .json({ error: 'Full name, username, email, and password are required.' })
  }

  const normalizedEmail = email.toLowerCase().trim()
  const normalizedUsername = username.toLowerCase().trim()

  const existingEmail = await usersCollection.findOne({ email: normalizedEmail })
  if (existingEmail) {
    return res.status(409).json({ error: 'This email is already registered.' })
  }

  const existingUsername = await usersCollection.findOne({ username: normalizedUsername })
  if (existingUsername) {
    return res.status(409).json({ error: 'This username is already taken.' })
  }

  const passwordHash = bcrypt.hashSync(password, 10)
  const newUser = {
    fullName: fullName.trim(),
    username: normalizedUsername,
    email: normalizedEmail,
    phone: phone ? phone.trim() : '',
    passwordHash,
    bio: 'Dream. Code. Achieve. 💙',
    createdAt: new Date().toISOString(),
  }

  try {
    const insertResult = await usersCollection.insertOne(newUser)
    await statsCollection.insertOne({
      userId: insertResult.insertedId,
      chats: 128,
      groups: 24,
      friends: 356,
      saved: 89,
    })

    const safeUser = safeUserRecord({ _id: insertResult.insertedId, ...newUser })
    return res.status(201).json({ user: safeUser })
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ error: 'This account already exists.' })
    }
    return res.status(500).json({ error: 'Unable to create account.' })
  }
})

app.post('/api/login', async (req, res) => {
  const { email, password } = req.body
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' })
  }

  const normalizedEmail = email.toLowerCase().trim()
  const userRecord = await usersCollection.findOne({ email: normalizedEmail })
  if (!userRecord) {
    return res.status(401).json({ error: 'Invalid email or password.' })
  }

  const isValid = bcrypt.compareSync(password, userRecord.passwordHash)
  if (!isValid) {
    return res.status(401).json({ error: 'Invalid email or password.' })
  }

  const safeUser = safeUserRecord(userRecord)
  res.json({ user: safeUser })
})

app.get('/api/profile/:id', async (req, res) => {
  let userId
  try {
    userId = new ObjectId(req.params.id)
  } catch {
    return res.status(400).json({ error: 'Invalid account id.' })
  }

  const user = await usersCollection.findOne({ _id: userId })
  if (!user) {
    return res.status(404).json({ error: 'User not found.' })
  }

  const stats = await statsCollection.findOne({ userId })
  res.json({ user: safeUserRecord(user), stats: stats || { chats: 0, groups: 0, friends: 0, saved: 0 } })
})

app.put('/api/profile/:id', async (req, res) => {
  let userId
  try {
    userId = new ObjectId(req.params.id)
  } catch {
    return res.status(400).json({ error: 'Invalid account id.' })
  }

  const user = await usersCollection.findOne({ _id: userId })
  if (!user) {
    return res.status(404).json({ error: 'User not found.' })
  }

  const { fullName, username, bio } = req.body

  if (fullName !== undefined && !fullName.trim()) {
    return res.status(400).json({ error: 'Full name cannot be empty.' })
  }

  if (username !== undefined) {
    const normalized = username.toLowerCase().trim()
    if (!normalized) {
      return res.status(400).json({ error: 'Username cannot be empty.' })
    }

    const existing = await usersCollection.findOne({ username: normalized })
    if (existing && existing._id.toString() !== userId.toString()) {
      return res.status(409).json({ error: 'This username is already taken.' })
    }
  }

  const changes = {}
  if (fullName !== undefined) changes.fullName = fullName.trim()
  if (username !== undefined) changes.username = username.toLowerCase().trim()
  if (bio !== undefined) changes.bio = bio.trim()

  try {
    await usersCollection.updateOne({ _id: userId }, { $set: changes })
    const updated = await usersCollection.findOne({ _id: userId })
    res.json({ user: safeUserRecord(updated) })
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ error: 'This username is already taken.' })
    }
    return res.status(500).json({ error: 'Unable to update profile.' })
  }
})

app.get('/api/recent-chats', (req, res) => {
  res.json({
    chats: [
      { id: 1, name: 'Rohan Verma', preview: 'Hey! Are we meeting today? 😊', time: '10:30 AM', unread: 2, online: true, initials: 'RV' },
      { id: 2, name: 'Ankita Sharma', preview: 'Sure! See you soon 🎉', time: '9:45 AM', unread: 1, online: true, initials: 'AS' },
      { id: 3, name: 'College Buddies 🎓', preview: 'Arjun: Notes uploaded in group', time: 'Yesterday', muted: true, initials: 'CB' },
      { id: 4, name: 'Sneha Patel', preview: 'Thanks a lot! 💙', time: 'Yesterday', online: false, initials: 'SP' },
    ],
  })
})

// Centralized error handler: logs the real error and returns a JSON body.
app.use((err, req, res, next) => {
  console.error(`[${new Date().toISOString()}] ERROR ${req.method} ${req.originalUrl}:`, err)
  res.status(err.status || 500).json({ error: err.message || 'Internal server error.' })
})

// Bind to 0.0.0.0 so LAN devices (and the Android emulator via 10.0.2.2) can reach the API.
app.listen(PORT, HOST, () => {
  console.log(`Pingo backend listening on http://${HOST}:${PORT}`)
})
