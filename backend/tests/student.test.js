
// import request from "supertest";
// import app from "../app.js";
// import { Console } from "winston/lib/winston/transports/index.js";

// describe("Student API Testing", () => {
//     test("GET /api/student should return success", async () => {
//         const response = await request(app).get("/api/student");

//         expect(response.status).toBe(200);
//         expect(response.body.message).toBe("student api routes");
//     });
   //test 2: api route should return 401 Unathuthorized when no token
//     test("GET /api/students should return 401",async () =>{
//         const response=await request(app)
//         .get("/api/students");

//  });
//})

// const agent=request.agent(app);

// let studentId;
 
// const testStudent={
//     name:"test student",
//     email:`test${Date.now()}@gmail.com`,
//     department:"COMPUTER SCIENCE",
//     age:22,
//     password:"test123456",
//     imageUrl:"imageUrl",
//     imagePublicId:"imagePublicId"
// };
// beforeAll(async()=>{
//     const login=await agent .post("/api/students")
//     .set("Content-Type","application/json;charset=utf-8")
//     .send({
//         email: process.env.TEST_EMAIL,
//         password:porocess.env.TEST_PASSWORD
//     })
//     Console.log("Login status:",login.status)
//     console.log("Login response:", login.body)
//     expect(login.status).toBe(200);
// },30000)



// import mongoose from "mongoose";
// import request from "supertest";
// import app from "../app.js";
// import connectDB from "../config/db.js";
// import dotenv from "dotenv";

// dotenv.config();

// //run before all tests
// beforeAll(async () => {
//     await connectDB();
// },15000);//,15000

// //Runs after all tests
// afterAll(async () =>{
//     await mongoose.disconnect();
// })

// describe("Student API Testing",()=>{
//     //test 1 : public API
//     test("GET/api/students should return success",async ()=>{
//         const response = await request(app).get("/api/student");

//         expect(response.status).toBe(200);
//         expect(response.body.message).toBe("student api");
//     });

//     //test 2: api route should return 4021 Unathuthorized when no token
//     test("GET /api/students should return 401",async () =>{
//         const response=await request(app)
//         .get("/api/students");

//         expect(response.status).toBe(401);
//     });
// });



// import mongoose from "mongoose";
// import request from "supertest";
// import app from "../app.js";
// import connectDB from "../config/db.js";
// import dotenv from "dotenv";

// dotenv.config();

// // Connect to database before running tests
// beforeAll(async () => {
//     await connectDB();
// }, 15000);

// // Disconnect after all tests
// afterAll(async () => {
//     await mongoose.disconnect();
// });

// describe("Student API Testing", () => {

//     // Test 1: Public API
//     test("GET /api/student should return success", async () => {
//         const response = await request(app)
//             .get("/api/student");

//         expect(response.status).toBe(200);
//         expect(response.body.message).toBe("student api");
//     });

//     // Test 2: Protected API
//     test("GET /api/students should return 401 without token", async () => {
//         const response = await request(app)
//             .get("/api/students");

//         expect(response.status).toBe(401);
//     });

// });





import request from "supertest";
import app from "../app.js";

import {
    connectTestDB,
    clearTestDB,
    closeTestDB
} from "./setup.js";

beforeAll(async()=>{
    await connectTestDB();
});
beforeEach(async()=>{
    await clearTestDB();
});
afterAll(async()=>{
    await closeTestDB();
});

describe("Student API Testing",()=>{

    test("GET students",async ()=>{

        const response=await request(app)
        .get("/api/students");

        expect(response.statusCode).toBe(200);
    });

    //test case 2
    test("POST student", async () => {
    const newStudent = {
        name: "kanika s",
        email: "kanikas@gmail.com",
        department: "cse",
        age: 22,
        password: "kanika",
        imageUrl: "http://example.com/image.jpg",
        imagePublicId: "image123"
    };

    const response = await request(app)
        .post("/api/students")
        .send(newStudent);

    console.log("STATUS:", response.statusCode);
    console.log("RESPONSE:", response.body);

    expect(response.statusCode).toBe(201);
    expect(response.body.message).toBe("Student created successfully");
});

    //test 3
    test("PUT student",async()=>{
        const newStudent={
            name:"kanika s",
            email:"kanikas@gmail.com",
            department:"cse",
            age:22,
            password:"kanika",
            imageUrl:"http://example.com/image.jpg",
            imagePublicId:"image123"
        };
        const response=await request(app)
        .post("/api/students")
        .send(newStudent);
        let studentId=response.body.student._Id
        const updatedStudent={
            name:"kani",
            email:"kani@gmail.com",
            department:"csbs",
            age:22,
            password:"kanika",
            imageUrl:"http://example.com/image.jpg",
            imagePublicId:"image123"
        }

        expect(response.statusCode).toBe(201);
        expect(response.body.message).toBe("Student created successfully")
    });
});