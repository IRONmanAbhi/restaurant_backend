require("dotenv").config();
const mongoose = require("mongoose");

const User = require("../models/User");
const Branch = require("../models/Branch");
const MenuItem = require("../models/MenuItem");
const Offer = require("../models/Offer");
const Order = require("../models/Order");
const Reservation = require("../models/Reservation");

const { hashPassword } = require("../utils/hash");
const {
    USER_ROLES,
    ORDER_STATUS,
    PAYMENT_STATUS,
    DISCOUNT_TYPE,
    RESERVATION_STATUS,
} = require("../utils/constants");

const MONGODB_URI = process.env.MONGODB_URI;
const DB_NAME = "mb_restaurant";

/* -------------------------------------------------- */
/* Utility helpers                                    */
/* -------------------------------------------------- */

const randomFromArray = (arr) => arr[Math.floor(Math.random() * arr.length)];

const randomInt = (min, max) =>
    Math.floor(Math.random() * (max - min + 1)) + min;

/* -------------------------------------------------- */
/* Seed script                                        */
/* -------------------------------------------------- */

async function seed() {
    await mongoose.connect(`${MONGODB_URI}/${DB_NAME}`);
    console.log("✅ Connected to DB");

    /* ---------- Clean DB ---------- */
    await Promise.all([
        User.deleteMany(),
        Branch.deleteMany(),
        MenuItem.deleteMany(),
        Offer.deleteMany(),
        Order.deleteMany(),
        Reservation.deleteMany(),
    ]);
    console.log("🧹 Database cleaned");

    /* ---------- Branches ---------- */
    const branches = await Branch.insertMany([
        {
            name: "Indiranagar Branch",
            address: "100 Feet Rd, Indiranagar",
            city: "Bangalore",
            phone: "9000000001",
        },
        {
            name: "Whitefield Branch",
            address: "ITPL Main Rd, Whitefield",
            city: "Bangalore",
            phone: "9000000002",
        },
        {
            name: "Koramangala Branch",
            address: "5th Block, Koramangala",
            city: "Bangalore",
            phone: "9000000003",
        },
    ]);
    console.log("🏢 Branches created");

    /* ---------- Users ---------- */
    const admin = await User.create({
        name: "Super Admin",
        email: "admin@restaurant.com",
        password: await hashPassword("admin123"),
        role: USER_ROLES.ADMIN,
    });

    const managerPassword = await hashPassword("manager123");

    const managers = await Promise.all(
        branches.map((branch, i) =>
            User.create({
                name: `Manager ${i + 1}`,
                email: `manager${i + 1}@restaurant.com`,
                password: managerPassword,
                role: USER_ROLES.MANAGER,
                branch: branch._id,
            })
        )
    );

    const customerPassword = await hashPassword("customer123");

    const customers = await Promise.all(
        Array.from({ length: 5 }).map((_, i) =>
            User.create({
                name: `Customer ${i + 1}`,
                email: `customer${i + 1}@mail.com`,
                password: customerPassword,
                role: USER_ROLES.CUSTOMER,
            })
        )
    );


    console.log("👤 Users created");

    /* ---------- Menu Items ---------- */
    const menuTemplates = [
        { name: "Paneer Butter Masala", price: 260, category: "main" },
        { name: "Veg Biryani", price: 220, category: "main" },
        { name: "Gulab Jamun", price: 90, category: "dessert" },
        { name: "Masala Dosa", price: 120, category: "starter" },
        { name: "Cold Coffee", price: 150, category: "beverage" },
    ];

    const menuItems = [];
    for (const branch of branches) {
        for (const item of menuTemplates) {
            menuItems.push({
                ...item,
                branch: branch._id,
            });
        }
    }

    const createdMenuItems = await MenuItem.insertMany(menuItems);
    console.log("🍽️ Menu items created");

    /* ---------- Offers ---------- */
    await Offer.create({
        title: "Flat 10% Off",
        description: "Applicable on all branches",
        discountType: DISCOUNT_TYPE.PERCENTAGE,
        discountValue: 10,
        branch: null,
    });

    await Promise.all(
        branches.map((branch) =>
            Offer.create({
                title: `₹100 OFF at ${branch.name}`,
                discountType: DISCOUNT_TYPE.FLAT,
                discountValue: 100,
                branch: branch._id,
            })
        )
    );
    console.log("🏷️ Offers created");

    /* ---------- Orders ---------- */
    const orders = [];

    for (let i = 0; i < 10; i++) {
        const customer = randomFromArray(customers);
        const branch = randomFromArray(branches);

        const branchMenu = createdMenuItems.filter(
            (m) => m.branch.toString() === branch._id.toString()
        );

        const selectedItems = branchMenu.slice(0, randomInt(1, 3));

        let total = 0;
        const items = selectedItems.map((item) => {
            const qty = randomInt(1, 3);
            total += item.price * qty;

            return {
                menuItem: item._id,
                quantity: qty,
                price: item.price,
            };
        });

        orders.push({
            customer: customer._id,
            branch: branch._id,
            items,
            totalAmount: total,
            status: randomFromArray(Object.values(ORDER_STATUS)),
            paymentStatus: PAYMENT_STATUS.PAID,
        });
    }

    await Order.insertMany(orders);
    console.log("🧾 Orders created");

    /* ---------- Reservations ---------- */
    const reservations = [];

    for (let i = 0; i < 6; i++) {
        reservations.push({
            customer: randomFromArray(customers)._id,
            branch: randomFromArray(branches)._id,
            reservationDate: new Date(
                Date.now() + randomInt(1, 7) * 24 * 60 * 60 * 1000
            ),
            numberOfGuests: randomInt(2, 6),
            status: randomFromArray(Object.values(RESERVATION_STATUS)),
        });
    }

    await Reservation.insertMany(reservations);
    console.log("📅 Reservations created");

    /* ---------- Done ---------- */
    console.log("🎉 Database seeding completed successfully");
    process.exit(0);
}

/* -------------------------------------------------- */
/* Execute                                            */
/* -------------------------------------------------- */

seed().catch((err) => {
    console.error("❌ Seed failed:", err);
    process.exit(1);
});
