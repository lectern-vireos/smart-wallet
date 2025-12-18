export type SmartWalletConfig = {
  rpcUrl: string;
  chainId: number;
};

export function validateSmartWalletConfig(config: SmartWalletConfig): void {
  if (!config) {
    throw new Error("Smart wallet configuration is required");
  }

  if (typeof config.rpcUrl !== "string" || config.rpcUrl.trim() === "") {
    throw new Error(
      "Invalid smart wallet configuration: 'rpcUrl' must be a non-empty string"
    );
  }

  if (!Number.isInteger(config.chainId) || config.chainId <= 0) {
    throw new Error(
      "Invalid smart wallet configuration: 'chainId' must be a positive integer"
    );
  }
}
