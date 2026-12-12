import assert from 'node:assert/strict'
// side broswer not main 
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import  request  from 'supertest'
import {describe, it, before, after} from 'node:test'


const API_URL = 'http://localhost:4000'

let serverProcess


// create a test to do item to run tests on

let testTodoId

//AUTHENTICATION TOKEN
let accessToken 

//Test account credentials from variable
const TEST_USERNAME = "jk"
const TEST_PASSWORD = "sala"

describe('GraphQL API', () => {
    before(async () => {

//make sure that the test user credentials have been provided
if (!TEST_USERNAME || !TEST_PASSWORD) {
    throw new Error('TEST_USERNAME or TEST_PASSWORD missing')
}

        serverProcess = spawn('node', ['./app.js'], {
            stdio: 'inherit'
        })
        let ready = false;

        for(let i = 0; i < 30; i++){
            try {
                await request(API_URL)
                    .post('/')
                    .send({ query: '{ _typename }'})
                ready = true 

                break;
            }   catch {
                await new Promise(resolve => setTimeout(resolve, 500))
            }

        }
        if (!ready){
            throw newError('API server did not start')}
    })
    //----------------------
    //API TESTS HERE 
    //---------------------
    //LOGIN AND RECIEVE ACCESS TOKEN

    it ('This should Authenticate user and return access token ', async () => {
        const response = await request(API_URL)
        .post('/')
        .send({
            query: `
            mutation Login($username: String!, $password: String!) {
                login(username: $username, password: $password) {
                    access_token
                    expires_in
                    token_type
                    username
                  }
                }`,

                //THESE ARE THE CREDENTIALS NEEDED FOR TEST ACCOUNT 
                variables: {
                    username: TEST_USERNAME,
                    password: TEST_PASSWORD
                }
        })
    // Check HTTP status
    assert.equal(response.status, 200)

    // Check GraphQL returned no errors
    assert.equal(response.body.errors, undefined)

    // Check the correct username was returned
    assert.equal(
      response.body.data.login.username,
      TEST_USERNAME
    )

    // Save the JWT token for later API tests
    accessToken = response.body.data.login.access_token

    // Check that the server actually returned a token
    assert.ok(accessToken)

    // Check that the authentication type is Bearer
    assert.equal(
      response.body.data.login.token_type,
      'Bearer'
    )

    })

    //--------------------
    //Add new todo 
    //---------------------

    it ('Should create and store a new todo item',
        async () => {
            // send mutation
            const response = await request(API_URL)
            .post('/')

            //USE ACCESS TOKEN in header
            .set('Authorization', `Bearer ${accessToken}`)
            .send({

                query: `
                mutation AddTodo($title: String!, $description: String!, $dueDate: String!) {
                addTodo(title: $title, description: $description, dueDate: $dueDate) {
                createdAt
                description
                dueDate
                id
                state
                title
                updatedAt
                    }
                }
                    `,

                variables: {
                    title: "Automatic Test Todo item",
                    description: "This is a test that will be created by API test ",
                    dueDate: "20261212",
                    
                }
            })

            //CHECK HTTP RESPONSE -> SHOULD BE 200
            assert.equal(response.status, 200)

            //Check graphql for errors
            assert.equal(response.body.errors, undefined)

            //Check that todo item was successfully created 
            assert.equal( response.body.data.addTodo.title, 'Automatic Test Todo item')

            //Check that default state == todo 
            assert.equal( response.body.data.addTodo.state, 'todo')

            //save the new todo item as a test item for later use

            testTodoId = response.body.data.addTodo.id


            // check that an id is returned 

            assert.ok(testTodoId)
        }
    )
    
    //---------------
    //Get all todos
    //-----------------
    it('SHould return all todo items found', 
        async () => {
            const response = await request(API_URL)
            .post('/')
            //USE ACCESS TOKEN in header
            .set('Authorization', `Bearer ${accessToken}`)
            .send({
                query: `
                query GetAllTodos {
                    getAllTodos {
                    createdAt
                    description
                    dueDate
                    id
                    state
                    title
                    updatedAt
                  }
                }
                `
            })

            //Confirm http response
            assert.equal(response.status, 200)

            //Check graphql for errors
            assert.equal(response.body.errors, undefined)

            //check that the newly created todo test item is found
            const foundTodo = response.body.data.getAllTodos.find( todo => todo.id === testTodoId)
            assert.ok(foundTodo)
        }
    )
    
    
    
    //---------------------
    //get todo item by id
    //--------------------



    it ('should return a todo item for an already existing ID ',
        async () => {
            const response = await request(API_URL)
            .post('/')
            //USE ACCESS TOKEN in header
            .set('Authorization', `Bearer ${accessToken}`)
            .send({ query: `
                query GetTodoById($id: ID!) {
                getTodoById(id : $id) {
                id
                title
                description
                state
                dueDate 
                }}
                `
            ,variables: {
                id: testTodoId
            }})
            //valid http status
            assert.equal(response.status, 200)

            //Check graphql for errors
            assert.equal(response.body.errors, undefined)
            
            // Check the todo item to see that id  confirm it is correct item
            assert.equal(response.body.data.getTodoById.id, testTodoId)

            // Check the todo item to see that title  confirm it is correct item
            assert.equal(response.body.data.getTodoById.title, 'Automatic Test Todo item')

        })

            //



//------------------------------
//UPDATE A TODO 
//------------------------------

    it ('should return an updated todo item for an already existing ID ',
        async () => {
            const response = await request(API_URL)
            .post('/')
            //USE ACCESS TOKEN in header
            .set('Authorization', `Bearer ${accessToken}`)
            .send({ query: `
                mutation UpdateTodo(
                    $updateTodoId: ID!,
                    $updateTodoState: String) {
                          updateTodo(
                          id: $updateTodoId,
                          state: $updateTodoState) {
                            id
                            title
                            state
                          }
                        }
                `
            ,variables: {
                updateTodoId: testTodoId,
                updateTodoState: 'doing'
            }})
            //valid http status
            assert.equal(response.status, 200)

            //Check graphql for errors
            assert.equal(response.body.errors, undefined)
            
            
            // Check the todo item to see that title  confirm it is correct item
            assert.equal(response.body.data.updateTodo.state, 'doing')

            // Check the todo item id  did not change 
            assert.equal(response.body.data.updateTodo.id, testTodoId)

            // Check the todo item to title did not change 
            assert.equal(response.body.data.updateTodo.title, 'Automatic Test Todo item')
        })

//------------------------
//DELETE TESTTODO
//-------------------------
        it('Should delete a todo item by id', async () => {

            const response = await request(API_URL)
            .post('/')
            .set('Authorization', `Bearer ${accessToken}`)
            .send({query: `
                mutation DeleteTodo($deleteTodoId: ID!) {
                          deleteTodo(id: $deleteTodoId)
                        }

                `, variables: {
                    deleteTodoId: testTodoId
                }

            })
            
            //valid http status
            assert.equal(response.status, 200)

            //Check graphql for errors
            assert.equal(response.body.errors, undefined)
            
            
            // Check the todo item was deleted -> returns true 
            assert.equal(response.body.data.deleteTodo, true )

        })
    })

    
    //ENDING here


    after(async () => {
        if (serverProcess && serverProcess.exitCode === null)
            {
                serverProcess.kill('SIGTERM')
                await once(serverProcess, 'exit')
            }
        
        

    })



