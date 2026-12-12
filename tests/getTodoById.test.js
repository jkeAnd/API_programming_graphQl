import assert from 'node:assert/strict'
import { it } from 'node:test'
import { getTodoById } from '../databases/todosdb.js'

it('should return todo item for a valid ID and existing todo item', async () => {

    const result = await getTodoById('c56d631e-2b0d-418a-a19c-13bf66606511')

    assert.ok(result)
    assert.equal(result.id, 'c56d631e-2b0d-418a-a19c-13bf66606511')
    assert.equal(result.title, 'Find some literature on express')
    assert.equal(result.description, ':-)')
    assert.equal(result.state, 'doing')
    assert.equal(result.dueDate, '1797372000000')

})