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


export const receiveInterestPayment = async (
  customerId,
  paymentData
) => {
  try {
    await connectDB();

    const amount = Number(paymentData.amount);
    const paymentDate = new Date(paymentData.paymentDate);
    const month = paymentData.month;

    if (!Number.isFinite(amount) || amount <= 0) {
      return {
        success: false,
        message: "Valid payment amount enter karein",
      };
    }

    if (isNaN(paymentDate.getTime()) || !/^\d{4}-\d{2}$/.test(month)) {
      return {
        success: false,
        message: "Valid payment date aur month enter karein",
      };
    }

    const customer = await Customer.findByIdAndUpdate(
      customerId,
      {
        $push: {
          payments: {
            amount,
            paymentDate,
            month,
          },
        },
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!customer) {
      return {
        success: false,
        message: "Customer nahi mila",
      };
    }

    revalidatePath(`/customer/${customerId}`);

    return {
      success: true,
      message: "Interest payment successfully received",
    };

  } catch (error) {
    console.log("Interest Payment Error:", error);

    return {
      success: false,
      message: "Interest payment save nahi hui",
    };
  }
};
