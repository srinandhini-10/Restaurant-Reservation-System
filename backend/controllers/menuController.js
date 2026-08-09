const db = require("../database");


// ==========================
// ADD MENU ITEM
// ==========================

exports.addMenuItem = (req, res) => {

    const {
        food_name,
        category,
        price,
        image,
        description
    } = req.body;


    const sql = `
        INSERT INTO menu
        (food_name, category, price, image, description)
        VALUES (?, ?, ?, ?, ?)
    `;


    db.query(
        sql,
        [
            food_name,
            category,
            price,
            image,
            description
        ],

        (err, result) => {

            if(err){

                console.log(err);

                return res.status(500).json({
                    message:"Error adding menu item"
                });

            }


            res.json({
                message:"Menu item added successfully!"
            });


        }
    );

};




// ==========================
// GET ALL MENU ITEMS
// ==========================

exports.getAllMenuItems = (req,res)=>{


    const sql = `
    SELECT * FROM menu
    ORDER BY id DESC
    `;


    db.query(sql,(err,results)=>{


        if(err){

            console.log(err);

            return res.status(500).json({
                message:"Failed to fetch menu items"
            });

        }


        res.json(results);


    });


};





// ==========================
// UPDATE MENU ITEM
// ==========================

exports.updateMenuItem = (req,res)=>{


    const id = req.params.id;


    const {
        food_name,
        category,
        price,
        image,
        description
    } = req.body;



    const sql = `
    UPDATE menu
    SET 
    food_name=?,
    category=?,
    price=?,
    image=?,
    description=?
    WHERE id=?
    `;



    db.query(

        sql,

        [
            food_name,
            category,
            price,
            image,
            description,
            id
        ],


        (err,result)=>{


            if(err){

                console.log(err);

                return res.status(500).json({
                    message:"Error updating menu item"
                });

            }



            res.json({
                message:"Menu item updated successfully!"
            });



        }

    );


};






// ==========================
// DELETE MENU ITEM
// ==========================

exports.deleteMenuItem = (req,res)=>{


    const id = req.params.id;



    const sql = `
    DELETE FROM menu
    WHERE id=?
    `;



    db.query(

        sql,

        [id],


        (err,result)=>{


            if(err){

                console.log(err);

                return res.status(500).json({
                    message:"Error deleting menu item"
                });

            }



            res.json({
                message:"Menu item deleted successfully!"
            });



        }

    );


};