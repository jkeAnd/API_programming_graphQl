import {describe, it, before, after, mock} from 'node:test'
import assert from 'node:assert/strict'
import jwt from 'jsonwebtoken'
import 'dotenv/config'
import assert from 'node:assert/strict'
// side broswer not main 
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import  request  from 'supertest'


const API_URL = 'http://localhost:4000'

let serverProcess


// create a test to do item to run tests on

let testTodoId 


let mockUser = null

// before each test 
beforeEach(() => {
    mockUser = null
});

mock.module('../databases/authdb.js', {
    exports: {
        getAuthUser: async () => mockUser 
    }
});

const { verifyToken } = await import('../services/tokenService.js')
const SECRET = process.env.JWT_ACCESS_SECRET

if(!SECRET) {
    throw new Error('JWT_ACCESS_SECRET is missing')
}

describe('verifyToken', () => {
    it('return null when authorization header is missing', async () => {
        const result = await verifyToken(null)

        assert.equal(result, null)
    })

    it('return null for an invalid JWT token', async () => {
        const result = await verifyToken('Bearer invalid-token')

        assert.equal(result, null)
    })

    it('return null when the user does not exist ', async () => {
        mockUser = null

        const token = jwt.sign ( {username: 'testuser'}, SECRET)
        const result = await verifyToken(`Bearer ${token}`)

        assert.equal(result, null)
    })

    it('return username for a vali token and existing user', async () => {
        mockUser = {
            username: 'testuser',
            password: 'hashed-password'
        }

        const token = jwt.sign ( {username: 'testuser'}, SECRET)
        const result = await verifyToken(`Bearer ${token}`)

        assert.equal(result, 'testuser')
    })
    
})