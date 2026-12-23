import { describe, expect, it } from "vitest";
import { birthdayFlow } from "../lib/birthday-flow";
describe("Birthday surprise sequence", () => {
  it("finishes boot before allowing decryption", () => {
    expect(birthdayFlow("boot", "DECRYPT")).toBe("boot");
    expect(birthdayFlow("boot", "BOOT_COMPLETE")).toBe("locked");
  });
  it("reveals only after an interactive unlock", () => {
    expect(birthdayFlow("locked", "REVEAL")).toBe("locked");
    expect(birthdayFlow("locked", "DECRYPT")).toBe("decrypting");
    expect(birthdayFlow("decrypting", "REVEAL")).toBe("revealed");
  });
  it("restarts with the surprise locked", () => {
    expect(birthdayFlow("revealed", "RESTART")).toBe("locked");
  });
});
