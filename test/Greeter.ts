import { loadFixture } from "@nomicfoundation/hardhat-toolbox/network-helpers";
import { expect } from "chai";
import hre from "hardhat";

describe("Greeter Contract", function () {

  async function deployGreeterFixture() {
    const Greeter = await hre.ethers.getContractFactory("Greeter");
    const greeter = await Greeter.deploy();

    return { greeter };
  }

  describe("Message Functions", function () {

    it("Should set a message", async function () {

      const { greeter } = await loadFixture(deployGreeterFixture);

      await greeter.setMessage("Hello Hardhat");

      const message = await greeter.getMessage();

      expect(message).to.equal("Hello Hardhat");

    });

    it("Should update the message", async function () {

      const { greeter } = await loadFixture(deployGreeterFixture);

      await greeter.setMessage("First Message");

      await greeter.setMessage("Second Message");

      const message = await greeter.getMessage();

      expect(message).to.equal("Second Message");

    });

  });

});