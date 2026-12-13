# API_programming_graphQl
2nd API programming project - Karelia26 - using GraphQl 

07.12.2026 - 
#-------------
1st asked AI for notes on graph ql to refresh memorry on core concepts. Re visited code from lectures. 
2nd created a new repo with former code from lectures. 
#-------------
#08.12.2026
#1st- issues with original code and authorization -> un authorized ( own user not working)
fix -> use  { username: 'jk', password: 'sala'},
            { username: 'pl', password: 'pass'}

2nd created and modifed todosdb . Database queries return * (all) instead of single values

#-------------------------------------------
11.12.2026
* implement all functions from former project 
    getToDoById,
    deleteToDo,
    
    addNewToDo,
    updateToDo,
    formatCheck,
    toCsv

* Having implemented the deleteTodo there seems to be a possible issue with the database or table as the api call seems to work however items are not deleted from database despite calls saying so .. lots of troubleshooting to fined the issue 
#-----------------

12.12.2026
1st- trying to create API tests . Researched and found some material / asked AI for example as 

API test work- some issues were found with server/database commit -> this took a long time to realsie what exactly was causing the server not to respond. The issue was with "await conn.commit()" either being implemented incorrectly or it missing completly from certain methods. This inturn meant that the function calls were executing the queries on the database, but they were not being commited.

13.12.2026
1st write a small summary of the issues that I struggled with yesterday. 
2nd UNIT test-> first going through the exampl given in class / looking at examples online. I see that unlike the API test the unit test when implemented correctly would not use actual data from database. Thus I will try to create mock data for the unit test to work on
3rd 
I came across many issues with trying to manipulate the mock database for this reason i will return to trying first to understand the logic behind it 


MOCK 
-> replaces maraidb connection with a connection with mockConnection - this in turn uses mockRows as  test database 
whenever a database query is executed the code thus returns values currently stored in the mock Rows 

It seems that I have been miss understanding how the MOCKROWS can be manipulated. I have instead been treating it like a java script array and thus expecting the behavioure to work in such a manner.




TESTS: 
API TEST:

node --test  tests/api.test.js
      
UNIT TEST : 
node --experimental-test-module-mocks --test tests/unit.test.js

note ("node --test tests/unit.test.js ") -> will not work with mock function 