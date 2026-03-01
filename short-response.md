# Short Response Questions

Answer each question below in your own words. Aim for 3–5 sentences per answer. Be specific — use the exact terms and concepts from the lesson.

Your responses will be evaluated out of 6 points. You can earn 3 points for writing quality and 3 points for the accuracy and precision of the technical content.

---

## Question 1: Server Basics

What does it mean for a server to be "listening"? In your answer, explain the roles of **host**, **port**, and **localhost**.

**Your answer here**:
When a server is "listening", it means it waits for incoming connections on a certain port. The **host**
is the network address that identifies a device on a network. A port is a number that tells the device which application should handle the connection. **localhost** refers to the local machine itself.

---

## Question 2: req and res

In the callback passed to `http.createServer((req, res) => { ... })`, what are `req` and `res`? Give at least one example of a property or method from each, and explain what it does.

**Your answer here**:
`req` is the request from the client, and `res` is the response the server sends back. One example is `req.url`, which gives the path of the requested URL. Another example is `res.end("Welcome to the page")`, which sends this text to the client and ends the response. 

---

## Question 3: Routing

What is **routing** in the context of a server, and how do you implement it using `node:http`? Why is it important to use `return` after calling `res.end()`?

**Your answer here**:
Routing is how a server decides what to do and what response to send when a client requests a specific URL. Using `node:http`, you implement it by checking `req.url` and `req.method` and using `if/else` statements to handle each case. It is important to use `return` after calling `res.end()` because it stops the rest of the function from running. Without `return`, the server might try to run more code or send another response, which can cause errors.