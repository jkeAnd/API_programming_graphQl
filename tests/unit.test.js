import {describe, it, mock, beforeEach} from 'node:test'
import assert from 'node:assert/strict'
import jwt from 'jsonwebtoken'
import 'dotenv/config'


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

    //Return data found in mock database
    query: mock.fn(async () => mockRows),

    //FAKE commit so not actualy saving to the real database 
    commit: mock.fn(async () => {}),

    //FAKE release so that no real connection is released 
    release: mock.fn()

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
const {  getAllTodos, getTodoById, addTodo, updateTodo, deleteTodo} = await import ('../databases/todosdb.js');

// before each test 
beforeEach(() => {
    //RESET fake database data
    mockRows = []
    // RESET previous query calls
    mockConnection.query.mock.resetCalls()
    //RESET previous commit calls
    mockConnection.commit.mock.resetCalls()
    //RESET previous release calls 
    mockConnection.release.mock.resetCalls()
});



//-------------------------------------
// GET ALL TODOS
//-------------------------------------

describe('getAllTodos', () => {

 it('should return all todo items', async () => {

  // Fake database items
  mockRows = [
   {
    id: '123',
    title: 'Study GraphQL',
    state: 'todo'
   },
   {
    id: '456',
    title: 'Study unit testing',
    state: 'doing'
   }
  ]


  // Call the actual function
  const result = await getAllTodos()


  // Check that two items were returned
  assert.equal(result.length, 2)


  // Check the first item title
  assert.equal(result[0].title, 'Study GraphQL')


  // Check the second item state
  assert.equal(result[1].state, 'doing')


  // Check that the database query was called once
  assert.equal(mockConnection.query.mock.callCount(), 1)

 })
})


//------------------
//GET todo by id 
//-----------------------

describe ('getTodoById', () => {
    
    it('getTodo by id should fetch an existing todo item by id', async () => {
    //Make sure that the item exists before calling 
    const fakeTestTodo = {
        id : '8910',
        title : 'Fetching by id',
        description: 'this is fake todoitem for unit testing fetching by id',
        state: 'todo'

    }
    //add to test data 
    mockRows = [fakeTestTodo]

    // call function
    const result = await getTodoById('8910');

    //check that the correct id was returned 
    assert.equal(result.id, '8910')

    //check that the correct title was returned 
    assert.equal(result.title, 'Fetching by id')

    // check that the databsae query was executed correctly 
    assert.equal(mockConnection.query.mock.callCount(), 1)

})

//NO ELEMENT of ID 
    it('getTodo by id for a element that does not exist', async () => {
        
        //empty database
        mockRows = []

        //call function 
        const result = await getTodoById('1111')

        assert.equal(result, null)

    })
})


//--------------------------------
//ADD todo
//--------------------------------

describe ('addTodo', () => {
    
    it('this should create and add successfully a new todo item', async () => {

        //simulate insetrting successfully 

        mockRows = { affectedRows: 1}


        //add element 
        const result = await addTodo({
            title :  'Unit testing addTodo',
            description: 'This is a unit test to add a fake entry ',
            updatedAt: '20261312',
            state: 'doing'
    })
        assert.ok(result)

        //check that the correct title was returned 
        assert.equal(result.title, 'Unit testing addTodo')

        // check that the databsae query was executed correctly 
        assert.equal(mockConnection.query.mock.callCount(), 1)
    })


})

/*
//-----------------------------
//Update todo 
//----------------------------------

 NOT WORKING CORRECTLY

describe('updateTodo', () => {
    it('should successfully update an existing todo item', async () => {
    
      // Fake database items
        mockRows = [
         {
          id: '777',
          title: 'UPDATE by id',
            description: 'this is fake todoitem for unit testing UPDATING by id',
             state: 'todo'
         }
        ] 


        // function call 
        const result = await updateTodo((id:'777', state: 'doing'))
        //TESTS 
        assert.ok(result)

        //check that the state was updated correctly  
        assert.equal(result.state, 'doing')


        
    })
})




//------------------
//UPDATE TODO id  v2
//-----------------------

describe ('updateTodo', () => {
    
    it('updateTodo by id should fetch an existing todo item by id and update it', async () => {
    //Make sure that the item exists before calling 
    
    mockRows = [{
        id : '8910',
        title : 'Fetching by id',
        description: 'this is fake todoitem for unit testing fetching by id',
        state: 'todo'

    }]

        //add element 

        const result = await updateTodo({
            id: '8910',
            title :  'Fetching by id',
            description: 'Updated state from todo -> doing ',
            updatedAt: '20261312',
            state: 'doing'
    })

    //check that the correct id was returned 
    assert.equal(result.id, '8910')

    console.log('CURRENT DATABSE MOCK ROWS = ', mockRows)

    //check that the correct title was returned 
    assert.equal(result.description, 'Updated state from todo -> doing ')

    //check that the correct title was returned 
    assert.equal(result.state, 'doing')

})


})
*/


//------------------------------------
// TEST DELETE TODO
//------------------------------------

describe('deleteTodo', () => {

 it('should return true when a todo is deleted', async () => {

  // Simulate one deleted database row being affected 
    mockRows = {affectedRows: 1}
  // Call the function
  const result = await deleteTodo('8910')


  // Check that deletion succeeded
  assert.equal(result, true)


 // Check that SQL was executed
  assert.equal(mockConnection.query.mock.callCount(), 2)

 })



 it('should return false when the todo does not exist', async () => {

  // Simulate zero deleted rows
  mockRows = {
   affectedRows: 0
  }


  // Call the function
  const result = await deleteTodo('999')


  // Check that nothing was deleted
  assert.equal(result, false)
 })

})