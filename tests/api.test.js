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

    //it block here


    after(async () => {
        if (serverProcess && serverProcess.exitCode === null)
            {
                serverProcess.kill('SIGTERM')
                await once(serverProcess, 'exit')
            }
        
        

    })
})