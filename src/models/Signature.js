import { DataTypes } from "sequelize";

import sequelize from "../config/database.js";

const Signature = sequelize.define(
  "Signature",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },

    documentId: {
      type: DataTypes.UUID,
      allowNull: false,
    },

    signedBy: {
      type: DataTypes.UUID,
      allowNull: false,
    },

    signerName: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    signatureHash: {
      type: DataTypes.TEXT,
      allowNull: false,
    },

    signedFilePath: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    status: {
      type: DataTypes.ENUM("SIGNED", "REVOKED"),
      defaultValue: "SIGNED",
    },
  },
  {
    tableName: "signatures",
    timestamps: true,
  },
);

export default Signature;
