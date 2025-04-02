import {
  agencyValidationSchema,
  investorValidationSchema,
} from "../validationSchemas";

describe("Agency Validation Schema", () => {
  describe("name validation", () => {
    it("should validate required name", async () => {
      await expect(
        agencyValidationSchema.validateAt("name", { name: "" }),
      ).rejects.toThrow("Agency name is required");
    });

    it("should validate minimum length", async () => {
      await expect(
        agencyValidationSchema.validateAt("name", { name: "a" }),
      ).rejects.toThrow("Name must be at least 2 characters");
    });

    it("should validate alphabetic characters", async () => {
      await expect(
        agencyValidationSchema.validateAt("name", { name: "Agency123" }),
      ).rejects.toThrow("Only alphabetic characters are allowed");
    });

    it("should accept valid names", async () => {
      await expect(
        agencyValidationSchema.validateAt("name", { name: "Test Agency" }),
      ).resolves.toBe("Test Agency");
    });
  });

  describe("ABN validation", () => {
    it("should validate required ABN", async () => {
      await expect(
        agencyValidationSchema.validateAt("abn", { abn: "" }),
      ).rejects.toThrow("ABN is required");
    });

    it("should validate ABN format", async () => {
      await expect(
        agencyValidationSchema.validateAt("abn", { abn: "123" }),
      ).rejects.toThrow("Invalid ABN - please check the number");
    });

    it("should accept valid ABN", async () => {
      await expect(
        agencyValidationSchema.validateAt("abn", { abn: "51 824 753 556" }),
      ).resolves.toBe("51 824 753 556");
    });

    it("should reject ABN with invalid checksum", async () => {
      await expect(
        agencyValidationSchema.validateAt("abn", { abn: "51 824 753 557" }),
      ).rejects.toThrow("Invalid ABN - please check the number");
    });
  });

  describe("email validation", () => {
    it("should validate required email", async () => {
      await expect(
        agencyValidationSchema.validateAt("email", { email: "" }),
      ).rejects.toThrow("Email is required");
    });

    it("should validate email format", async () => {
      await expect(
        agencyValidationSchema.validateAt("email", { email: "invalid-email" }),
      ).rejects.toThrow("Invalid email format");
    });

    it("should accept valid email", async () => {
      await expect(
        agencyValidationSchema.validateAt("email", {
          email: "test@example.com",
        }),
      ).resolves.toBe("test@example.com");
    });
  });

  describe("phone validation", () => {
    it("should validate required phone", async () => {
      await expect(
        agencyValidationSchema.validateAt("phone", { phone: "" }),
      ).rejects.toThrow("Phone is required");
    });

    it("should validate minimum length", async () => {
      await expect(
        agencyValidationSchema.validateAt("phone", { phone: "1234567" }),
      ).rejects.toThrow("Phone number seems too short");
    });

    it("should accept valid phone", async () => {
      await expect(
        agencyValidationSchema.validateAt("phone", { phone: "0412345678" }),
      ).resolves.toBe("0412345678");
    });
  });
});

describe("Investor Validation Schema", () => {
  describe("fullName validation", () => {
    it("should validate required fullName", async () => {
      await expect(
        investorValidationSchema.validateAt("fullName", { fullName: "" }),
      ).rejects.toThrow("Full name is required");
    });

    it("should validate minimum length", async () => {
      await expect(
        investorValidationSchema.validateAt("fullName", { fullName: "a" }),
      ).rejects.toThrow("Name must be at least 2 characters");
    });

    it("should validate alphabetic characters", async () => {
      await expect(
        investorValidationSchema.validateAt("fullName", {
          fullName: "John123",
        }),
      ).rejects.toThrow("Only alphabetic characters are allowed");
    });

    it("should accept valid names", async () => {
      await expect(
        investorValidationSchema.validateAt("fullName", {
          fullName: "John Doe",
        }),
      ).resolves.toBe("John Doe");
    });
  });

  describe("ABN validation (optional)", () => {
    it("should accept empty ABN", async () => {
      await expect(
        investorValidationSchema.validateAt("abn", { abn: "" }),
      ).resolves.toBe("");
    });

    it("should validate ABN format when provided", async () => {
      await expect(
        investorValidationSchema.validateAt("abn", { abn: "123" }),
      ).rejects.toThrow("Invalid ABN - please check the number");
    });

    it("should accept valid ABN", async () => {
      await expect(
        investorValidationSchema.validateAt("abn", { abn: "51 824 753 556" }),
      ).resolves.toBe("51 824 753 556");
    });
  });

  describe("mobile validation", () => {
    it("should validate required mobile", async () => {
      await expect(
        investorValidationSchema.validateAt("mobile", { mobile: "" }),
      ).rejects.toThrow("Mobile is required");
    });

    it("should validate minimum length", async () => {
      await expect(
        investorValidationSchema.validateAt("mobile", { mobile: "1234567" }),
      ).rejects.toThrow("Mobile number seems too short");
    });

    it("should accept valid mobile", async () => {
      await expect(
        investorValidationSchema.validateAt("mobile", { mobile: "0412345678" }),
      ).resolves.toBe("0412345678");
    });
  });
});
