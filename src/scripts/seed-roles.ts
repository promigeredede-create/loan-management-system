import "dotenv/config";
import mongoose from "mongoose";

import { User } from "../modules/users/user.model";
import { hashPassword } from "../common/utils/hash";
import { env } from "../config/env";
import { ROLES } from "../common/constants/roles";

async function seed() {
  try {
    await mongoose.connect(env.MONGODB_URI);

    console.log("MongoDB Connected");

    const users = [
      {
        firstName: "Admin",
        lastName: "User",
        email: "admin@lms.com",
        password: "password@123",
        role: ROLES.ADMIN,
      },
      {
        firstName: "Borrower",
        lastName: "User",
        email: "borrower@lms.com",
        password: "password@123",
        role: ROLES.BORROWER,
      },
      {
        firstName: "Sales",
        lastName: "Executive",
        email: "sales@lms.com",
        password: "password@123",
        role: ROLES.SALES,
      },
      {
        firstName: "Sanction",
        lastName: "Officer",
        email: "sanction@lms.com",
        password: "password@123",
        role: ROLES.SANCTION,
      },
      {
        firstName: "Disbursement",
        lastName: "Officer",
        email: "disbursement@lms.com",
        password: "password@123",
        role: ROLES.DISBURSEMENT,
      },
      {
        firstName: "Collection",
        lastName: "Officer",
        email: "collection@lms.com",
        password: "password@123",
        role: ROLES.COLLECTION,
      },
    ];

    for (const user of users) {
      const exists = await User.findOne({
        email: user.email,
      });

      if (exists) {
        console.log(`${user.email} already exists`);
        continue;
      }

      await User.create({
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        password: await hashPassword(user.password),
        role: user.role,
        isActive: true,
      });

      console.log(`Created ${user.email}`);
    }

    console.log("\nSeed completed successfully.");
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seed();
