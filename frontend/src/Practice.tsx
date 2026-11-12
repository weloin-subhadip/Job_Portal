import React from 'react'


interface Good{
    city: string,
    age : number 
};

export const Practice = () => {

    let studentData : string[]=[
        "Subhadip Deshmukh", "Howrah Zilla School"
    ];

    let employee : {
        title: string,
        age: number,
        married: boolean
    }={
        title: "hiii subhadip",
        age : 26,
        married: false
    };

    let good : Good = {
        city : "Kolkata",
        age : 2000,

    };


    
  return (
    <>
    <h1>Practice task </h1>

    <p>{studentData[0]}</p>
    <p>{studentData[1]}</p>

    <h2>title : {employee.title}</h2>
    <h2>age : {employee.age}</h2>
    <h2>married : {employee.married}</h2>

    <h1>{good.city}</h1>
    <h1>{good.age}</h1>


    </>
  )
}

export default Practice;
