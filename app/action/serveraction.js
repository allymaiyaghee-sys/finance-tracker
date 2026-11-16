"use server";
import { revalidatePath } from "next/cache";
import connectDB from "@/connectDB/db";
import Customer from "@/app/models/Customer";

export const saveCustomer = async (customerData) => {
  try {
    await connectDB();

    const customer = await Customer.create(customerData);
    const checkCustomers = await Customer.find();
    console.log("AFTER SAVE CUSTOMERS:", checkCustomers.length);
    revalidatePath("/"); // Revalidate the dashboard page after saving a new customer

    return {
      success: true,
      message: "Customer saved successfully",
      customer: JSON.parse(JSON.stringify(customer)),
    };
  } catch (error) {
    console.log("Save Customer Error:", error);

    return {
      success: false,
      message: "Customer save nahi hua",
    };
  }
};