import swaggerUi from "swagger-ui-express";
import { Express } from "express";

export const swaggerSpec = {
  openapi: "3.0.0",
  info: {
    title: "Loan Management System API",
    version: "1.0.0",
    description: "LMS backend APIs",
  },
  servers: [
    {
      url: "http://localhost:5000/api/v1",
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
      },
    },
  },
  security: [{ bearerAuth: [] }],
  paths: {
    /* =========================
       AUTH
    ========================= */
    "/auth/register": {
      post: {
        tags: ["Auth"],
        summary: "Register borrower",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["firstName", "email", "password"],
                properties: {
                  firstName: { type: "string", example: "Aditya" },
                  lastName: { type: "string", example: "Bhardwaj" },
                  email: { type: "string", example: "aditya@gmail.com" },
                  password: { type: "string", example: "123456" },
                },
              },
            },
          },
        },
        responses: {
          201: { description: "Borrower registered successfully" },
        },
      },
    },
    "/auth/login": {
      post: {
        tags: ["Auth"],
        summary: "Login user",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["email", "password"],
                properties: {
                  email: { type: "string", example: "admin@gmail.com" },
                  password: { type: "string", example: "123456" },
                },
              },
            },
          },
        },
        responses: {
          200: { description: "Login successful" },
        },
      },
    },

    /* =========================
       USERS
    ========================= */
    "/users/me": {
      get: {
        tags: ["Users"],
        summary: "Get my profile",
        responses: {
          200: { description: "Profile fetched successfully" },
        },
      },
    },
    "/users": {
      get: {
        tags: ["Users"],
        summary: "Get all users",
        parameters: [
          {
            in: "query",
            name: "role",
            schema: { type: "string" },
            required: false,
          },
        ],
        responses: {
          200: { description: "Users fetched successfully" },
        },
      },
    },
    "/users/employee": {
      post: {
        tags: ["Users"],
        summary: "Create employee user",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["firstName", "email", "password", "role"],
                properties: {
                  firstName: { type: "string", example: "Rahul" },
                  lastName: { type: "string", example: "Sharma" },
                  email: { type: "string", example: "sales@gmail.com" },
                  password: { type: "string", example: "123456" },
                  role: {
                    type: "string",
                    example: "SALES",
                    enum: [
                      "ADMIN",
                      "SALES",
                      "SANCTION",
                      "DISBURSEMENT",
                      "COLLECTION",
                    ],
                  },
                },
              },
            },
          },
        },
        responses: {
          201: { description: "Employee user created successfully" },
        },
      },
    },
    "/users/{userId}": {
      get: {
        tags: ["Users"],
        summary: "Get user by id",
        parameters: [
          {
            in: "path",
            name: "userId",
            required: true,
            schema: { type: "string" },
          },
        ],
        responses: {
          200: { description: "User fetched successfully" },
        },
      },
    },
    "/users/{userId}/status": {
      patch: {
        tags: ["Users"],
        summary: "Update user active status",
        parameters: [
          {
            in: "path",
            name: "userId",
            required: true,
            schema: { type: "string" },
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["isActive"],
                properties: {
                  isActive: { type: "boolean", example: true },
                },
              },
            },
          },
        },
        responses: {
          200: { description: "User status updated successfully" },
        },
      },
    },

    /* =========================
       APPLICATIONS
    ========================= */
    "/applications/personal-details": {
      post: {
        tags: ["Applications"],
        summary: "Save borrower personal details and run BRE",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: [
                  "fullName",
                  "pan",
                  "dateOfBirth",
                  "monthlySalary",
                  "employmentMode",
                ],
                properties: {
                  fullName: { type: "string", example: "Aditya Bhardwaj" },
                  pan: { type: "string", example: "ABCDE1234F" },
                  dateOfBirth: { type: "string", example: "1998-05-10" },
                  monthlySalary: { type: "number", example: 50000 },
                  employmentMode: {
                    type: "string",
                    example: "SALARIED",
                    enum: ["SALARIED", "SELF_EMPLOYED", "UNEMPLOYED"],
                  },
                },
              },
            },
          },
        },
        responses: {
          200: { description: "Personal details saved" },
        },
      },
    },
    "/applications/upload-salary-slip": {
      post: {
        tags: ["Applications"],
        summary: "Upload salary slip",
        requestBody: {
          required: true,
          content: {
            "multipart/form-data": {
              schema: {
                type: "object",
                required: ["salarySlip"],
                properties: {
                  salarySlip: {
                    type: "string",
                    format: "binary",
                  },
                },
              },
            },
          },
        },
        responses: {
          200: { description: "Salary slip uploaded successfully" },
        },
      },
    },
    "/applications/submit": {
      post: {
        tags: ["Applications"],
        summary: "Submit loan application",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["loanAmount", "tenureDays"],
                properties: {
                  loanAmount: { type: "number", example: 200000 },
                  tenureDays: { type: "number", example: 180 },
                },
              },
            },
          },
        },
        responses: {
          201: { description: "Loan application submitted successfully" },
        },
      },
    },
    "/applications/me/latest": {
      get: {
        tags: ["Applications"],
        summary: "Get my latest application",
        responses: {
          200: { description: "Latest application fetched successfully" },
        },
      },
    },
    "/applications/me/{applicationId}": {
      get: {
        tags: ["Applications"],
        summary: "Get my application by id",
        parameters: [
          {
            in: "path",
            name: "applicationId",
            required: true,
            schema: { type: "string" },
          },
        ],
        responses: {
          200: { description: "Application fetched successfully" },
        },
      },
    },

    /* =========================
       LOANS
    ========================= */
    "/loans/me": {
      get: {
        tags: ["Loans"],
        summary: "Get my loans",
        parameters: [
          {
            in: "query",
            name: "status",
            required: false,
            schema: { type: "string" },
          },
        ],
        responses: {
          200: { description: "Loans fetched successfully" },
        },
      },
    },
    "/loans/me/id/{loanId}": {
      get: {
        tags: ["Loans"],
        summary: "Get my loan by id",
        parameters: [
          {
            in: "path",
            name: "loanId",
            required: true,
            schema: { type: "string" },
          },
        ],
        responses: {
          200: { description: "Loan fetched successfully" },
        },
      },
    },
    "/loans/me/number/{loanNumber}": {
      get: {
        tags: ["Loans"],
        summary: "Get my loan by loan number",
        parameters: [
          {
            in: "path",
            name: "loanNumber",
            required: true,
            schema: { type: "string" },
          },
        ],
        responses: {
          200: { description: "Loan fetched successfully" },
        },
      },
    },

    /* =========================
       PAYMENTS
    ========================= */
    "/payments": {
      post: {
        tags: ["Payments"],
        summary: "Create payment",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["loanId", "utrNumber", "amount", "paymentDate"],
                properties: {
                  loanId: { type: "string" },
                  utrNumber: { type: "string", example: "UTR123456789" },
                  amount: { type: "number", example: 10000 },
                  paymentDate: { type: "string", example: "2026-06-25" },
                },
              },
            },
          },
        },
        responses: {
          201: { description: "Payment recorded successfully" },
        },
      },
    },
    "/payments/loan/{loanId}": {
      get: {
        tags: ["Payments"],
        summary: "Get payments by loan id",
        parameters: [
          {
            in: "path",
            name: "loanId",
            required: true,
            schema: { type: "string" },
          },
        ],
        responses: {
          200: { description: "Payments fetched successfully" },
        },
      },
    },
    "/payments/{paymentId}": {
      get: {
        tags: ["Payments"],
        summary: "Get payment by id",
        parameters: [
          {
            in: "path",
            name: "paymentId",
            required: true,
            schema: { type: "string" },
          },
        ],
        responses: {
          200: { description: "Payment fetched successfully" },
        },
      },
    },

    /* =========================
       DASHBOARD - SALES
    ========================= */
    "/dashboard/sales/leads": {
      get: {
        tags: ["Dashboard - Sales"],
        summary: "Get sales leads",
        responses: {
          200: { description: "Sales leads fetched successfully" },
        },
      },
    },
    "/dashboard/sales/in-progress-applications": {
      get: {
        tags: ["Dashboard - Sales"],
        summary: "Get in-progress applications",
        responses: {
          200: { description: "In-progress applications fetched successfully" },
        },
      },
    },

    /* =========================
       DASHBOARD - SANCTION
    ========================= */
    "/dashboard/sanction/applied-loans": {
      get: {
        tags: ["Dashboard - Sanction"],
        summary: "Get applied loans",
        responses: {
          200: { description: "Applied loans fetched successfully" },
        },
      },
    },
    "/dashboard/sanction/{loanId}/approve": {
      patch: {
        tags: ["Dashboard - Sanction"],
        summary: "Approve loan",
        parameters: [
          {
            in: "path",
            name: "loanId",
            required: true,
            schema: { type: "string" },
          },
        ],
        responses: {
          200: { description: "Loan sanctioned successfully" },
        },
      },
    },
    "/dashboard/sanction/{loanId}/reject": {
      patch: {
        tags: ["Dashboard - Sanction"],
        summary: "Reject loan",
        parameters: [
          {
            in: "path",
            name: "loanId",
            required: true,
            schema: { type: "string" },
          },
        ],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["rejectionReason"],
                properties: {
                  rejectionReason: {
                    type: "string",
                    example: "Income documents mismatch",
                  },
                },
              },
            },
          },
        },
        responses: {
          200: { description: "Loan rejected successfully" },
        },
      },
    },

    /* =========================
       DASHBOARD - DISBURSEMENT
    ========================= */
    "/dashboard/disbursement/sanctioned-loans": {
      get: {
        tags: ["Dashboard - Disbursement"],
        summary: "Get sanctioned loans",
        responses: {
          200: { description: "Sanctioned loans fetched successfully" },
        },
      },
    },
    "/dashboard/disbursement/{loanId}/disburse": {
      patch: {
        tags: ["Dashboard - Disbursement"],
        summary: "Mark loan as disbursed",
        parameters: [
          {
            in: "path",
            name: "loanId",
            required: true,
            schema: { type: "string" },
          },
        ],
        responses: {
          200: { description: "Loan disbursed successfully" },
        },
      },
    },

    /* =========================
       DASHBOARD - COLLECTION
    ========================= */
    "/dashboard/collection/disbursed-loans": {
      get: {
        tags: ["Dashboard - Collection"],
        summary: "Get disbursed loans for collection",
        responses: {
          200: { description: "Disbursed loans fetched successfully" },
        },
      },
    },
    "/dashboard/collection/{loanId}/payments": {
      get: {
        tags: ["Dashboard - Collection"],
        summary: "Get loan payments for collection",
        parameters: [
          {
            in: "path",
            name: "loanId",
            required: true,
            schema: { type: "string" },
          },
        ],
        responses: {
          200: { description: "Loan payments fetched successfully" },
        },
      },
    },
    "/dashboard/collection/payment": {
      post: {
        tags: ["Dashboard - Collection"],
        summary: "Record payment from collection dashboard",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                required: ["loanId", "utrNumber", "amount", "paymentDate"],
                properties: {
                  loanId: { type: "string" },
                  utrNumber: { type: "string", example: "UTR123456789" },
                  amount: { type: "number", example: 10000 },
                  paymentDate: { type: "string", example: "2026-06-25" },
                },
              },
            },
          },
        },
        responses: {
          201: { description: "Payment recorded successfully" },
        },
      },
    },
  },
} as const;

export const setupSwagger = (app: Express) => {
  app.get("/api-docs.json", (_req, res) => {
    res.setHeader("Content-Type", "application/json");
    res.send(swaggerSpec);
  });

  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
};
