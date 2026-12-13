import {describe, it, mock, beforeEach} from 'node:test'
import assert from 'node:assert/strict'
import jwt from 'jsonwebtoken'
import 'dotenv/config'
import {  getAllTodos, GetTodoById, addTodo, updateTodo, deleteTodo} from '../databases/todosdb.js'
import { pool } from '../databases/mariadb.js'


//-----------------------------------
//UNIT TESTS FOR Token verification
//---------------------------------


// first define the mock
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

// ------------------------------
// UNIT TEST - graphq methods 
//------------------------------

// first define the mock DATABASE
let mockRows = []

//A fake connection to the database 

const mockConnection = {

}



// Replace with fake connection (pool)
mock.module('../databases/mariadb.js', {
    exports: {
       
        pool: {
            getConnection: async () => mockConnection
        }
    }
});

//IMPORT NEEDED FUNCTION (AFTER DEFINING THE MOCK ):
const {  getAllTodos, GetTodoById, addTodo, updateTodo, deleteTodo} = await import ('../databases/todosdb.js');

// before each test 
beforeEach(() => {
    //RESET fake database data
    mockRows = []
    // RESET previous query calls
    //RESET previous commit calls
    //RESET previous release calls 
});