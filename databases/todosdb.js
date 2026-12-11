import {pool} from './mariadb.js'
import { v4 as uuidv4 } from 'uuid'

export const getAllTodos = async () => {
    let conn

    try {
        conn = await pool.getConnection()

        const rows = await conn.query(
            'SELECT * FROM todoitems',
        )
        console.log('TODOS:', rows)
        /* The table was empty to begin with*/ 
        return rows /*.length > 0 ? rows : null*/
    } catch (error) {
        console.error('Database error:', error)
        throw error
    } finally {
        if (conn) conn.release();
    }
}



export const getTodoById = async (id) => {
    let conn

    try {
        conn = await pool.getConnection()

        const rows = await conn.query(
            'SELECT * FROM todoitems WHERE id = ?', [id]
        )

        return rows.length > 0 ? rows[0] : null  
    } catch (error) {
        console.error('Database error:', error);
        throw error;
    } finally {
        if (conn) conn.release();
    }
};
//UPDATE TODO 
export const updateTodo = async (
    id, title, description, state, dueDate
                ) => {
                let conn

                try {
                conn = await pool.getConnection()

                await conn.query(
                    `UPDATE todoitems SET
                    title = ?,
                    description = ?,
                    state = ?,
                    dueDate = ?,
                    updatedAT = ?
                    WHERE id = ?`,
                    [
                        title,
                        description,
                        state,
                        dueDate,
                        new Date(),
                        id
                    ])

            return getTodoById(id)

    } catch (error) {
        console.error('Database error:', error);
        throw error;
    } finally {
        if (conn) conn.release();
    }
};

// DELETE BY ID
export const deleteTodo = async (id) => {
    let conn

    try {
        conn = await pool.getConnection()
        
        const rows = await conn.query(
            'DELETE FROM todoitems WHERE id = ?', [id]
        )
        const check = await conn.query(
            'SELECT * FROM todoitems WHERE id = ?', [id]
        )
        console.log('DELETE RESULT', rows)
        console.log('AFTER', check)

        return rows.affectedRows > 0; // If an item was found and deleted   
    } catch (error) {
        console.error('Database error:', error);
        throw error;
    } finally {
        if (conn) conn.release();
    }
};


export const addTodo = async (newTodo) => {
    let conn

    try {
        conn = await pool.getConnection()
        const newId = uuidv4()
        const now = new Date()
        const newtodoData = {
            id: newId,
            title: newTodo.title,
            description: newTodo.description,
            state: newTodo.state || 'todo',
            dueDate: newTodo.dueDate,
            createdAt: now,
            updatedAt: now


        }

        const result = await conn.query(
            'INSERT INTO todoitems (id, title, description, state, dueDate, createdAt, updatedAt) VALUES (?, ?,? , ?, ?, ?, ?)',
            [newtodoData.id, newtodoData.title, newtodoData.description, newtodoData.state, newtodoData.dueDate, newtodoData.createdAt, newtodoData.updatedAt]
        )
        if (result.affectedRows !== 1) {
            throw new Error('todo insertion failed')
        }
        await conn.commit()

        return newtodoData
    } catch (error) {
        console.log('Database error:', error)
        throw error
    } finally {
        if (conn) conn.release()
    }
}