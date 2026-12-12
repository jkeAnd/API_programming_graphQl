import assert from 'node:assert/strict'
// side broswer not main 
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import  request  from 'supertest'
import {describe, it, before, after} from 'node:test'


const API_URL = 'http://localhost:4000'

let serverProcess

describe('GraphQL API', () => {
    before(async () => {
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
    //API TESTS HERE 
    //---------------------
    //get todo item by id

    it ('should return a todo item for an already existing ID ',
        async () => {
            const response = await request(API_URL)
            .post('/')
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
                id: 'c56d631e-2b0d-418a-a19c-13bf66606511'
            }})
            //valid 
            assert.equal(response.status, 200)

        });
    //Delete todo by id
    it ('Removes todo item by id- All content relating to the item will be removed ',
        async () => {
            const response = await request(API_URL)
            .post('/')
            .send({query: `
                query DeleteTodoById($id:ID!){
                deleteTodoById(id : $id)}
                `})
        }
    )
    //ENDING here


    after(async () => {
        if (serverProcess && serverProcess.exitCode === null)
            {
                serverProcess.kill('SIGTERM')
                await once(serverProcess, 'exit')
            }
        
        

    })


})
