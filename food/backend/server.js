const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const path = require("path");

const db = require("./database");
const userRoutes = require("./routes/userRoutes");
const menuRoutes = require("./routes/menuRoutes");

const app = express();


// ==========================
// MIDDLEWARE
// ==========================

app.use(cors());

app.use(bodyParser.json());

app.use(bodyParser.urlencoded({
    extended: true
}));

// Serve HTML, CSS, JS and images
app.use(express.static(path.join(__dirname, "..")));
// ==========================
// USER ROUTES
// ==========================

app.use("/api/users", userRoutes);

app.use("/api/menu", menuRoutes);


// ==========================
// HOME ROUTE
// ==========================

app.get("/", (req, res) => {

    res.send("Restaurant Reservation System Backend Running");

});


// ==========================
// DATABASE TEST ROUTE
// ==========================

app.get("/test-db", (req, res) => {

    db.query("SELECT 1", (err) => {

        if (err) {

            return res.status(500).json({
                success:false,
                message:"Database connection failed"
            });

        }


        res.json({
            success:true,
            message:"MySQL Database Connected Successfully"
        });


    });

});



// ==========================
// REGISTER API
// ==========================

app.post("/register", (req, res) => {


    const {
        name,
        email,
        phone,
        password
    } = req.body;


    console.log("===== NEW USER REGISTERED =====");

    console.log(name);
    console.log(email);
    console.log(phone);


    res.status(201).json({

        message:"Registration Successful!"

    });


});



// ==========================
// LOGIN API
// ==========================

app.post("/login", (req,res)=>{


    const {
        email,
        password
    } = req.body;


    console.log("===== LOGIN REQUEST =====");

    console.log("Email:",email);


    res.status(200).json({

        message:"Login Successful!"

    });


});



// ==========================
// FORGOT PASSWORD API
// ==========================

app.post("/forgot-password",(req,res)=>{


    const {
        email
    } = req.body;


    console.log("Password reset request:");

    console.log(email);



    res.status(200).json({

        message:"Password reset request received!"

    });


});



// ==========================
// RESERVATION API
// ==========================

app.post("/reserve",(req,res)=>{


    const {

        name,
        phone,
        email,
        date,
        time,
        guests,
        requests

    } = req.body;



    console.log("===== NEW RESERVATION =====");

    console.log(req.body);



    const sql = `

    INSERT INTO reservations

    (name, phone, email, reservation_date, reservation_time, guests, requests)

    VALUES (?, ?, ?, ?, ?, ?, ?)

    `;



    db.query(

        sql,

        [
            name,
            phone,
            email,
            date,
            time,
            guests,
            requests
        ],


        (err,result)=>{


            if(err){

                console.log("Database Error:");
                console.log(err);


                return res.status(500).json({

                    message:"Reservation Failed"

                });


            }



            res.status(200).json({

                message:"Table reserved successfully!"

            });



        }


    );



});




// ==========================
// GET ALL RESERVATIONS
// ADMIN DASHBOARD
// ==========================

app.get("/reservations",(req,res)=>{


    const sql="SELECT * FROM reservations";



    db.query(sql,(err,results)=>{


        if(err){


            console.log(err);


            return res.status(500).json({

                message:"Failed to fetch reservations"

            });


        }



        res.json(results);



    });


});




// ==========================
// SERVER START
// ==========================

const PORT = 5050;

// ==========================
// APPROVE RESERVATION
// ==========================

app.put("/reservations/:id/approve",(req,res)=>{

    const id = req.params.id;

    db.query(
        "UPDATE reservations SET status='Approved' WHERE id=?",
        [id],
        (err,result)=>{

            if(err){

                console.log(err);

                return res.status(500).json({
                    message:"Approval Failed"
                });

            }

            res.json({
                message:"Reservation Approved Successfully!"
            });

        }
    );

});


// ==========================
// REJECT RESERVATION
// ==========================

app.put("/reservations/:id/reject",(req,res)=>{

    const id = req.params.id;

    db.query(
        "UPDATE reservations SET status='Rejected' WHERE id=?",
        [id],
        (err,result)=>{

            if(err){

                console.log(err);

                return res.status(500).json({
                    message:"Rejection Failed"
                });

            }

            res.json({
                message:"Reservation Rejected Successfully!"
            });

        }
    );

});

app.listen(PORT,()=>{


    console.log(`Server running on port ${PORT}`);


});