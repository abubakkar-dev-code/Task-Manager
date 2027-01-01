import { randomBytes, scrypt as scryptCallback, timingSafeEqual } from 'node:crypto'
import { promisify } from 'node:util'
import User from '../models/user.model.js'

const scrypt = promisify(scryptCallback)

async function hashPassword(password, salt = randomBytes(16).toString('hex')) {
  const key = await scrypt(password, salt, 64)
  return `${salt}:${key.toString('hex')}`
}

async function passwordMatches(password, savedHash) {
  const [salt, keyHex] = savedHash.split(':')
  const actual = await scrypt(password, salt, 64)
  const expected = Buffer.from(keyHex, 'hex')
  return actual.length === expected.length && timingSafeEqual(actual, expected)
}

function createToken(user) {
  return randomBytes(32).toString('hex')
}

export async function register(req, res) {
  try {
    const name = String(req.body.name || '').trim()
    const email = String(req.body.email || '').trim().toLowerCase()
    const password = String(req.body.password || '')
    if (name.length < 2 || !email || password.length < 8) {
      return res.status(400).json({ message: 'Enter your name, a valid email, and a password of at least 8 characters.' })
    }
    if (await User.exists({ email })) return res.status(409).json({ message: 'An account with this email already exists.' })

    const user = await User.create({ name, email, passwordHash: await hashPassword(password) })
    return res.status(201).json({ token: createToken(user), user: { id: user._id, name: user.name, email: user.email } })
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ message: 'An account with this email already exists.' })
    return res.status(500).json({ message: 'Could not create your account. Try again.' })
  }
}

export async function login(req, res) {
  try {
    const email = String(req.body.email || '').trim().toLowerCase()
    const password = String(req.body.password || '')
    const user = await User.findOne({ email })
    if (!user || !(await passwordMatches(password, user.passwordHash))) {
      return res.status(401).json({ message: 'Email or password is incorrect.' })
    }
    return res.json({ token: createToken(user), user: { id: user._id, name: user.name, email: user.email } })
  } catch {
    return res.status(500).json({ message: 'Could not sign in. Try again.' })
  }
}
