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