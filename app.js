const express = require("express");
const cors = require("cors");
const Joi = require("joi");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

const weapons = [
    {
        id: 1,
        name: "Buster Sword",
        description: "Cloud's iconic starting weapon.",
        image: "images/buster-sword.png"
    },
    {
        id: 2,
        name: "Crystal Sword",
        description: "A powerful sword made for heavy attacks.",
        image: "images/crystal-sword1.png"
    },
    {
        id: 3,
        name: "Rune Blade",
        description: "A weapon designed for strong Materia use.",
        image: "images/rune-blade.png"
    },
    {
        id: 4,
        name: "Umbral Blade",
        description: "A dark blade made for aggressive combat.",
        image: "images/umbral-blade.png"
    },
    {
        id: 5,
        name: "Igneous Saber",
        description: "A powerful saber focused on physical attacks.",
        image: "images/igneous-saber.png"
    },
    {
        id: 6,
        name: "Sleek Saber",
        description: "A lighter weapon made for speed.",
        image: "images/sleek-saber.png"
    },
    {
        id: 7,
        name: "Slipstream Saber",
        description: "A fast saber made for aggressive combat.",
        image: "images/slipstream-saber.png"
    }
];

const weaponSchema = Joi.object({
    name: Joi.string().min(3).max(50).required(),
    description: Joi.string().min(10).max(200).required(),
    image: Joi.string().required()
});


// GET ALL WEAPONS
app.get("/api/weapons", (req, res) => {
    res.json(weapons);
});


// ADD NEW WEAPON
app.post("/api/weapons", (req, res) => {
    const { error } = weaponSchema.validate(req.body);

    if (error) {
        return res.status(400).json({
            success: false,
            message: error.details[0].message
        });
    }

    const newId =
        weapons.length > 0
            ? Math.max(...weapons.map((weapon) => weapon.id)) + 1
            : 1;

    const newWeapon = {
        id: newId,
        name: req.body.name,
        description: req.body.description,
        image: req.body.image
    };

    weapons.push(newWeapon);

    res.status(201).json({
        success: true,
        message: "Weapon added successfully.",
        weapon: newWeapon
    });
});


// EDIT WEAPON
app.put("/api/weapons/:id", (req, res) => {
    const weaponId = parseInt(req.params.id);

    const weaponIndex = weapons.findIndex(
        (weapon) => weapon.id === weaponId
    );

    if (weaponIndex === -1) {
        return res.status(404).json({
            success: false,
            message: "Weapon not found."
        });
    }

    const { error } = weaponSchema.validate(req.body);

    if (error) {
        return res.status(400).json({
            success: false,
            message: error.details[0].message
        });
    }

    const updatedWeapon = {
        id: weaponId,
        name: req.body.name,
        description: req.body.description,
        image: req.body.image
    };

    weapons[weaponIndex] = updatedWeapon;

    res.status(200).json({
        success: true,
        message: "Weapon updated successfully.",
        weapon: updatedWeapon
    });
});


// DELETE WEAPON
app.delete("/api/weapons/:id", (req, res) => {
    const weaponId = parseInt(req.params.id);

    const weaponIndex = weapons.findIndex(
        (weapon) => weapon.id === weaponId
    );

    if (weaponIndex === -1) {
        return res.status(404).json({
            success: false,
            message: "Weapon not found."
        });
    }

    const deletedWeapon = weapons.splice(weaponIndex, 1)[0];

    res.status(200).json({
        success: true,
        message: "Weapon deleted successfully.",
        weapon: deletedWeapon
    });
});


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});