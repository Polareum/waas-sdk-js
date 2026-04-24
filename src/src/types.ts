/* eslint-disable @typescript-eslint/no-empty-interface */
/**
 * Strongly-typed models generated from WAAS OpenAPI schema.
 */

/**
 * Represents arbitrary-precision integer values used by some blockchain endpoints.
 */
export type BigInteger = string | number | bigint;

/**
 * Represents AddBlockchainNetworkRequest.
 */
export interface AddBlockchainNetworkRequest {
  /**
   * Gets or sets the name.
   */
  name?: string | null;

  /**
   * Gets or sets the blockchainType.
   */
  blockchainType?: BlockchainType;

  /**
   * Gets or sets the rpcUrl.
   */
  rpcUrl?: string | null;

  /**
   * Gets or sets the rpcAuth.
   */
  rpcAuth?: string | null;

  /**
   * Gets or sets the chainIdentifier.
   */
  chainIdentifier?: string | null;

  /**
   * Gets or sets the nativeCoinDecimals.
   */
  nativeCoinDecimals?: number;

  /**
   * Gets or sets the evmUseLegacyTransaction.
   */
  evmUseLegacyTransaction?: boolean | null;

  /**
   * Gets or sets the evmCalculateGasIfNotSet.
   */
  evmCalculateGasIfNotSet?: boolean | null;

}

/**
 * Represents BlockchainNetworkForAdminDto.
 */
export interface BlockchainNetworkForAdminDto {
  /**
   * Gets or sets the id.
   */
  id?: string;

  /**
   * Gets or sets the name.
   */
  name?: string | null;

  /**
   * Gets or sets the blockchainType.
   */
  blockchainType?: BlockchainType;

  /**
   * Gets or sets the rpcUrl.
   */
  rpcUrl?: string | null;

  /**
   * Gets or sets the rpcAuth.
   */
  rpcAuth?: string | null;

  /**
   * Gets or sets the chainIdentifier.
   */
  chainIdentifier?: string | null;

  /**
   * Gets or sets the nativeCoinDecimals.
   */
  nativeCoinDecimals?: number;

  /**
   * Gets or sets the evmUseLegacyTransaction.
   */
  evmUseLegacyTransaction?: boolean | null;

  /**
   * Gets or sets the evmCalculateGasIfNotSet.
   */
  evmCalculateGasIfNotSet?: boolean | null;

  /**
   * Gets or sets the createdAt.
   */
  createdAt?: string;

  /**
   * Gets or sets the updatedAt.
   */
  updatedAt?: string;

}

/**
 * Represents BlockchainNetworkForUsersDto.
 */
export interface BlockchainNetworkForUsersDto {
  /**
   * Gets or sets the id.
   */
  id?: string;

  /**
   * Gets or sets the name.
   */
  name?: string | null;

  /**
   * Gets or sets the blockchainType.
   */
  blockchainType?: BlockchainType;

  /**
   * Gets or sets the chainIdentifier.
   */
  chainIdentifier?: string | null;

  /**
   * Gets or sets the nativeCoinDecimals.
   */
  nativeCoinDecimals?: number;

}

/**
 * Represents BlockchainNetworkListItemForAdminDto.
 */
export interface BlockchainNetworkListItemForAdminDto {
  /**
   * Gets or sets the id.
   */
  id?: string;

  /**
   * Gets or sets the name.
   */
  name?: string | null;

  /**
   * Gets or sets the blockchainType.
   */
  blockchainType?: BlockchainType;

  /**
   * Gets or sets the rpcUrl.
   */
  rpcUrl?: string | null;

  /**
   * Gets or sets the rpcAuth.
   */
  rpcAuth?: string | null;

  /**
   * Gets or sets the chainIdentifier.
   */
  chainIdentifier?: string | null;

  /**
   * Gets or sets the nativeCoinDecimals.
   */
  nativeCoinDecimals?: number;

  /**
   * Gets or sets the createdAt.
   */
  createdAt?: string;

  /**
   * Gets or sets the updatedAt.
   */
  updatedAt?: string;

}

/**
 * Represents BlockchainNetworkListItemForAdminDtoPagedResult.
 */
export interface BlockchainNetworkListItemForAdminDtoPagedResult {
  /**
   * Gets or sets the totalItemsCount.
   */
  totalItemsCount?: number;

  /**
   * Gets or sets the items.
   */
  items?: Array<BlockchainNetworkListItemForAdminDto> | null;

}

/**
 * Represents BlockchainNetworkListItemForUsersDto.
 */
export interface BlockchainNetworkListItemForUsersDto {
  /**
   * Gets or sets the id.
   */
  id?: string;

  /**
   * Gets or sets the name.
   */
  name?: string | null;

  /**
   * Gets or sets the blockchainType.
   */
  blockchainType?: BlockchainType;

  /**
   * Gets or sets the chainIdentifier.
   */
  chainIdentifier?: string | null;

  /**
   * Gets or sets the nativeCoinDecimals.
   */
  nativeCoinDecimals?: number;

}

/**
 * Represents BlockchainNetworkListItemForUsersDtoPagedResult.
 */
export interface BlockchainNetworkListItemForUsersDtoPagedResult {
  /**
   * Gets or sets the totalItemsCount.
   */
  totalItemsCount?: number;

  /**
   * Gets or sets the items.
   */
  items?: Array<BlockchainNetworkListItemForUsersDto> | null;

}

/**
 * Represents BlockchainType.
 */
export type BlockchainType = "None" | "Evm" | "Utxo" | "Solana" | "Cardano" | "Polkadot" | "Near" | "Stellar" | "Ton" | "UtxoBitcoinMainnet" | "UtxoBitcoinTestnet" | "UtxoLitecoinMainnet" | "UtxoLitecoinTestnet" | "UtxoBitcoinCashMainnet" | "UtxoBitcoinCashTestnet" | "UtxoDogecoinMainnet" | "UtxoDogecoinTestnet" | "Ripple" | "Sui" | "Tron";

/**
 * Represents CardanoAccountInfoResponse.
 */
export interface CardanoAccountInfoResponse {
  /**
   * Gets or sets the address.
   */
  address?: string | null;

  /**
   * Gets or sets the stakeAddress.
   */
  stakeAddress?: string | null;

  /**
   * Gets or sets the addressType.
   */
  addressType?: string | null;

  /**
   * Gets or sets the isScript.
   */
  isScript?: boolean;

  /**
   * Gets or sets the transactionCount.
   */
  transactionCount?: number;

  /**
   * Gets or sets the balance.
   */
  balance?: number | null;

}

/**
 * Represents CardanoEstimateFeeRequest.
 */
export interface CardanoEstimateFeeRequest {
  /**
   * Gets or sets the networkReference.
   */
  networkReference?: string | null;

  /**
   * Gets or sets the transactionSizeBytes.
   */
  transactionSizeBytes?: number;

}

/**
 * Represents CardanoEstimateFeeResponse.
 */
export interface CardanoEstimateFeeResponse {
  /**
   * Gets or sets the estimatedFee.
   */
  estimatedFee?: number | null;

}

/**
 * Represents CardanoGetNativeBalanceResponse.
 */
export interface CardanoGetNativeBalanceResponse {
  /**
   * Gets or sets the balance.
   */
  balance?: number | null;

}

/**
 * Represents CardanoTransactionResponse.
 */
export interface CardanoTransactionResponse {
  /**
   * Gets or sets the transactionHash.
   */
  transactionHash?: string | null;

}

/**
 * Represents CardanoTransactionStatusResponse.
 */
export interface CardanoTransactionStatusResponse {
  /**
   * Gets or sets the transactionHash.
   */
  transactionHash?: string | null;

  /**
   * Gets or sets the isFound.
   */
  isFound?: boolean;

  /**
   * Gets or sets the isPending.
   */
  isPending?: boolean;

  /**
   * Gets or sets the blockHash.
   */
  blockHash?: string | null;

  /**
   * Gets or sets the blockHeight.
   */
  blockHeight?: number | null;

  /**
   * Gets or sets the fee.
   */
  fee?: number | null;

}

/**
 * Represents CardanoTransferRequest.
 */
export interface CardanoTransferRequest {
  /**
   * Gets or sets the networkReference.
   */
  networkReference?: string | null;

  /**
   * Gets or sets the signedTransactionCborHex.
   */
  signedTransactionCborHex?: string | null;

}

/**
 * Represents Erc1155BalanceOfBatchResponse.
 */
export interface Erc1155BalanceOfBatchResponse {
  /**
   * Gets or sets the balances.
   */
  balances?: Array<BigInteger> | null;

}

/**
 * Represents Erc1155BalanceOfResponse.
 */
export interface Erc1155BalanceOfResponse {
  /**
   * Gets or sets the balance.
   */
  balance?: BigInteger;

}

/**
 * Represents Erc1155BatchSafeTransferFromRequest.
 */
export interface Erc1155BatchSafeTransferFromRequest {
  /**
   * Gets or sets the networkReference.
   */
  networkReference?: string | null;

  /**
   * Gets or sets the tokenAddress.
   */
  tokenAddress?: string | null;

  /**
   * Gets or sets the walletReference.
   */
  walletReference?: string | null;

  /**
   * Gets or sets the fromAddress.
   */
  fromAddress?: string | null;

  /**
   * Gets or sets the toAddress.
   */
  toAddress?: string | null;

  /**
   * Gets or sets the tokenIds.
   */
  tokenIds?: Array<BigInteger> | null;

  /**
   * Gets or sets the amounts.
   */
  amounts?: Array<number> | null;

  /**
   * Gets or sets the dataHex.
   */
  dataHex?: string | null;

  /**
   * Gets or sets the gasPolicy.
   */
  gasPolicy?: GasPolicyDto;

}

/**
 * Represents Erc1155MintBatchRequest.
 */
export interface Erc1155MintBatchRequest {
  /**
   * Gets or sets the networkReference.
   */
  networkReference?: string | null;

  /**
   * Gets or sets the tokenAddress.
   */
  tokenAddress?: string | null;

  /**
   * Gets or sets the walletReference.
   */
  walletReference?: string | null;

  /**
   * Gets or sets the toAddress.
   */
  toAddress?: string | null;

  /**
   * Gets or sets the tokenIds.
   */
  tokenIds?: Array<BigInteger> | null;

  /**
   * Gets or sets the amounts.
   */
  amounts?: Array<number> | null;

  /**
   * Gets or sets the dataHex.
   */
  dataHex?: string | null;

  /**
   * Gets or sets the gasPolicy.
   */
  gasPolicy?: GasPolicyDto;

}

/**
 * Represents Erc1155MintRequest.
 */
export interface Erc1155MintRequest {
  /**
   * Gets or sets the networkReference.
   */
  networkReference?: string | null;

  /**
   * Gets or sets the tokenAddress.
   */
  tokenAddress?: string | null;

  /**
   * Gets or sets the walletReference.
   */
  walletReference?: string | null;

  /**
   * Gets or sets the account.
   */
  account?: string | null;

  /**
   * Gets or sets the tokenId.
   */
  tokenId?: BigInteger;

  /**
   * Gets or sets the amount.
   */
  amount?: number | null;

  /**
   * Gets or sets the dataHex.
   */
  dataHex?: string | null;

  /**
   * Gets or sets the gasPolicy.
   */
  gasPolicy?: GasPolicyDto;

}

/**
 * Represents Erc1155SafeTransferFromRequest.
 */
export interface Erc1155SafeTransferFromRequest {
  /**
   * Gets or sets the networkReference.
   */
  networkReference?: string | null;

  /**
   * Gets or sets the tokenAddress.
   */
  tokenAddress?: string | null;

  /**
   * Gets or sets the walletReference.
   */
  walletReference?: string | null;

  /**
   * Gets or sets the fromAddress.
   */
  fromAddress?: string | null;

  /**
   * Gets or sets the toAddress.
   */
  toAddress?: string | null;

  /**
   * Gets or sets the tokenId.
   */
  tokenId?: BigInteger;

  /**
   * Gets or sets the amount.
   */
  amount?: number | null;

  /**
   * Gets or sets the dataHex.
   */
  dataHex?: string | null;

  /**
   * Gets or sets the gasPolicy.
   */
  gasPolicy?: GasPolicyDto;

}

/**
 * Represents Erc20AllowanceResponse.
 */
export interface Erc20AllowanceResponse {
  /**
   * Gets or sets the allowance.
   */
  allowance?: BigInteger;

}

/**
 * Represents Erc20ApproveRequest.
 */
export interface Erc20ApproveRequest {
  /**
   * Gets or sets the networkReference.
   */
  networkReference?: string | null;

  /**
   * Gets or sets the tokenAddress.
   */
  tokenAddress?: string | null;

  /**
   * Gets or sets the walletReference.
   */
  walletReference?: string | null;

  /**
   * Gets or sets the spenderAddress.
   */
  spenderAddress?: string | null;

  /**
   * Gets or sets the amount.
   */
  amount?: number | null;

  /**
   * Gets or sets the gasPolicy.
   */
  gasPolicy?: GasPolicyDto;

}

/**
 * Represents Erc20MintRequest.
 */
export interface Erc20MintRequest {
  /**
   * Gets or sets the networkReference.
   */
  networkReference?: string | null;

  /**
   * Gets or sets the tokenAddress.
   */
  tokenAddress?: string | null;

  /**
   * Gets or sets the walletReference.
   */
  walletReference?: string | null;

  /**
   * Gets or sets the toAddress.
   */
  toAddress?: string | null;

  /**
   * Gets or sets the blockchainAmount.
   */
  blockchainAmount?: number | null;

  /**
   * Gets or sets the gasPolicy.
   */
  gasPolicy?: GasPolicyDto;

}

/**
 * Represents Erc20TotalSupplyResponse.
 */
export interface Erc20TotalSupplyResponse {
  /**
   * Gets or sets the totalSupply.
   */
  totalSupply?: BigInteger;

}

/**
 * Represents Erc20TransferFromRequest.
 */
export interface Erc20TransferFromRequest {
  /**
   * Gets or sets the networkReference.
   */
  networkReference?: string | null;

  /**
   * Gets or sets the tokenAddress.
   */
  tokenAddress?: string | null;

  /**
   * Gets or sets the caller.
   */
  caller?: string | null;

  /**
   * Gets or sets the fromAddress.
   */
  fromAddress?: string | null;

  /**
   * Gets or sets the toAddress.
   */
  toAddress?: string | null;

  /**
   * Gets or sets the amount.
   */
  amount?: number | null;

  /**
   * Gets or sets the gasPolicy.
   */
  gasPolicy?: GasPolicyDto;

}

/**
 * Represents Erc20TransferRequest.
 */
export interface Erc20TransferRequest {
  /**
   * Gets or sets the networkReference.
   */
  networkReference?: string | null;

  /**
   * Gets or sets the tokenAddress.
   */
  tokenAddress?: string | null;

  /**
   * Gets or sets the fromAddress.
   */
  fromAddress?: string | null;

  /**
   * Gets or sets the toAddress.
   */
  toAddress?: string | null;

  /**
   * Gets or sets the amount.
   */
  amount?: number | null;

  /**
   * Gets or sets the gasPolicy.
   */
  gasPolicy?: GasPolicyDto;

}

/**
 * Represents Erc721BalanceOfResponse.
 */
export interface Erc721BalanceOfResponse {
  /**
   * Gets or sets the balance.
   */
  balance?: BigInteger;

}

/**
 * Represents Erc721OwnerOfResponse.
 */
export interface Erc721OwnerOfResponse {
  /**
   * Gets or sets the ownerAddress.
   */
  ownerAddress?: string | null;

}

/**
 * Represents Erc721SafeMintRequest.
 */
export interface Erc721SafeMintRequest {
  /**
   * Gets or sets the networkReference.
   */
  networkReference?: string | null;

  /**
   * Gets or sets the tokenAddress.
   */
  tokenAddress?: string | null;

  /**
   * Gets or sets the walletReference.
   */
  walletReference?: string | null;

  /**
   * Gets or sets the toAddress.
   */
  toAddress?: string | null;

  /**
   * Gets or sets the tokenId.
   */
  tokenId?: BigInteger;

  /**
   * Gets or sets the gasPolicy.
   */
  gasPolicy?: GasPolicyDto;

}

/**
 * Represents Erc721SafeTransferFromRequest.
 */
export interface Erc721SafeTransferFromRequest {
  /**
   * Gets or sets the networkReference.
   */
  networkReference?: string | null;

  /**
   * Gets or sets the tokenAddress.
   */
  tokenAddress?: string | null;

  /**
   * Gets or sets the walletReference.
   */
  walletReference?: string | null;

  /**
   * Gets or sets the fromAddress.
   */
  fromAddress?: string | null;

  /**
   * Gets or sets the toAddress.
   */
  toAddress?: string | null;

  /**
   * Gets or sets the dataHex.
   */
  dataHex?: string | null;

  /**
   * Gets or sets the tokenId.
   */
  tokenId?: BigInteger;

  /**
   * Gets or sets the gasPolicy.
   */
  gasPolicy?: GasPolicyDto;

}

/**
 * Represents Erc721TransferFromRequest.
 */
export interface Erc721TransferFromRequest {
  /**
   * Gets or sets the networkReference.
   */
  networkReference?: string | null;

  /**
   * Gets or sets the tokenAddress.
   */
  tokenAddress?: string | null;

  /**
   * Gets or sets the walletReference.
   */
  walletReference?: string | null;

  /**
   * Gets or sets the fromAddress.
   */
  fromAddress?: string | null;

  /**
   * Gets or sets the toAddress.
   */
  toAddress?: string | null;

  /**
   * Gets or sets the tokenId.
   */
  tokenId?: BigInteger;

  /**
   * Gets or sets the gasPolicy.
   */
  gasPolicy?: GasPolicyDto;

}

/**
 * Represents EvmBurnRequest.
 */
export interface EvmBurnRequest {
  /**
   * Gets or sets the networkReference.
   */
  networkReference?: string | null;

  /**
   * Gets or sets the tokenAddress.
   */
  tokenAddress?: string | null;

  /**
   * Gets or sets the walletReference.
   */
  walletReference?: string | null;

  /**
   * Gets or sets the blockchainAmount.
   */
  blockchainAmount?: number | null;

  /**
   * Gets or sets the gasPolicy.
   */
  gasPolicy?: GasPolicyDto;

}

/**
 * Represents EvmDeployRequest.
 */
export interface EvmDeployRequest {
  /**
   * Gets or sets the networkReference.
   */
  networkReference?: string | null;

  /**
   * Gets or sets the walletReference.
   */
  walletReference?: string | null;

  /**
   * Gets or sets the bytecode.
   */
  bytecode?: string | null;

  /**
   * Gets or sets the abiJson.
   */
  abiJson?: string | null;

  /**
   * Gets or sets the constructorArguments.
   */
  constructorArguments?: unknown;

  /**
   * Gets or sets the gasPolicy.
   */
  gasPolicy?: GasPolicyDto;

  /**
   * Gets or sets the nonce.
   */
  nonce?: BigInteger;

  /**
   * Gets or sets the valueWei.
   */
  valueWei?: BigInteger;

}

/**
 * Represents EvmDeployResponse.
 */
export interface EvmDeployResponse {
  /**
   * Gets or sets the transactionHash.
   */
  transactionHash?: string | null;

  /**
   * Gets or sets the contractAddress.
   */
  contractAddress?: string | null;

}

/**
 * Represents EvmGetNativeBalanceResponse.
 */
export interface EvmGetNativeBalanceResponse {
  /**
   * Gets or sets the balance.
   */
  balance?: number | null;

}

/**
 * Represents EvmNativeTransferRequest.
 */
export interface EvmNativeTransferRequest {
  /**
   * Gets or sets the networkReference.
   */
  networkReference?: string | null;

  /**
   * Gets or sets the from.
   */
  from?: string | null;

  /**
   * Gets or sets the toAddress.
   */
  toAddress?: string | null;

  /**
   * Gets or sets the amount.
   */
  amount?: number | null;

  /**
   * Gets or sets the nonce.
   */
  nonce?: BigInteger;

  /**
   * Gets or sets the gasPolicy.
   */
  gasPolicy?: GasPolicyDto;

}

/**
 * Represents EvmPauseRequest.
 */
export interface EvmPauseRequest {
  /**
   * Gets or sets the networkReference.
   */
  networkReference?: string | null;

  /**
   * Gets or sets the tokenAddress.
   */
  tokenAddress?: string | null;

  /**
   * Gets or sets the walletReference.
   */
  walletReference?: string | null;

  /**
   * Gets or sets the gasPolicy.
   */
  gasPolicy?: GasPolicyDto;

}

/**
 * Represents EvmTransactionResponse.
 */
export interface EvmTransactionResponse {
  /**
   * Gets or sets the transactionHash.
   */
  transactionHash?: string | null;

}

/**
 * Represents EvmUnpauseRequest.
 */
export interface EvmUnpauseRequest {
  /**
   * Gets or sets the networkReference.
   */
  networkReference?: string | null;

  /**
   * Gets or sets the tokenAddress.
   */
  tokenAddress?: string | null;

  /**
   * Gets or sets the walletReference.
   */
  walletReference?: string | null;

  /**
   * Gets or sets the gasPolicy.
   */
  gasPolicy?: GasPolicyDto;

}

/**
 * Represents ExportedWalletDto.
 */
export interface ExportedWalletDto {
  /**
   * Gets or sets the id.
   */
  id?: string;

  /**
   * Gets or sets the name.
   */
  name?: string | null;

  /**
   * Gets or sets the privateKeyHex.
   */
  privateKeyHex?: string | null;

  /**
   * Gets or sets the chainCodeHex.
   */
  chainCodeHex?: string | null;

  /**
   * Gets or sets the addresses.
   */
  addresses?: Array<WalletAddressDto> | null;

}

/**
 * Represents GasPolicyDto.
 */
export interface GasPolicyDto {
  /**
   * Gets or sets the legacy_GasPriceGwei.
   */
  legacy_GasPriceGwei?: BigInteger;

  /**
   * Gets or sets the legacy_GasLimit.
   */
  legacy_GasLimit?: BigInteger;

  /**
   * Gets or sets the eiP1599_MaxFeePerGas.
   */
  eiP1599_MaxFeePerGas?: BigInteger;

  /**
   * Gets or sets the eiP1599_MaxPriorityFeePerGas.
   */
  eiP1599_MaxPriorityFeePerGas?: BigInteger;

  /**
   * Gets or sets the isLegacy.
   */
  isLegacy?: boolean;

  /**
   * Gets or sets the is1599.
   */
  is1599?: boolean;

}

/**
 * Represents GenerateRandomKeyWalletRequest.
 */
export interface GenerateRandomKeyWalletRequest {
  /**
   * Gets or sets the name.
   */
  name?: string | null;

  /**
   * Gets or sets the exportable.
   */
  exportable?: boolean;

}

/**
 * Represents ImportWalletByMnemonicsRequest.
 */
export interface ImportWalletByMnemonicsRequest {
  /**
   * Gets or sets the name.
   */
  name?: string | null;

  /**
   * Gets or sets the mnemonics.
   */
  mnemonics?: string | null;

  /**
   * Gets or sets the exportable.
   */
  exportable?: boolean;

}

/**
 * Represents ImportWalletByPrivateKeyRequest.
 */
export interface ImportWalletByPrivateKeyRequest {
  /**
   * Gets or sets the name.
   */
  name?: string | null;

  /**
   * Gets or sets the privateKeyHex.
   */
  privateKeyHex?: string | null;

  /**
   * Gets or sets the chainCodeHex.
   */
  chainCodeHex?: string | null;

  /**
   * Gets or sets the exportable.
   */
  exportable?: boolean;

}

/**
 * Represents NearAccessKeyItemDto.
 */
export interface NearAccessKeyItemDto {
  /**
   * Gets or sets the publicKey.
   */
  publicKey?: string | null;

  /**
   * Gets or sets the nonce.
   */
  nonce?: number;

  /**
   * Gets or sets the permissionType.
   */
  permissionType?: string | null;

  /**
   * Gets or sets the allowance.
   */
  allowance?: string | null;

  /**
   * Gets or sets the receiverId.
   */
  receiverId?: string | null;

  /**
   * Gets or sets the methodNames.
   */
  methodNames?: Array<string> | null;

}

/**
 * Represents NearAccessKeysResponse.
 */
export interface NearAccessKeysResponse {
  /**
   * Gets or sets the accountId.
   */
  accountId?: string | null;

  /**
   * Gets or sets the keys.
   */
  keys?: Array<NearAccessKeyItemDto> | null;

  /**
   * Gets or sets the blockHeight.
   */
  blockHeight?: number;

  /**
   * Gets or sets the blockHash.
   */
  blockHash?: string | null;

}

/**
 * Represents NearAccountInfoResponse.
 */
export interface NearAccountInfoResponse {
  /**
   * Gets or sets the accountId.
   */
  accountId?: string | null;

  /**
   * Gets or sets the amount.
   */
  amount?: number | null;

  /**
   * Gets or sets the locked.
   */
  locked?: number | null;

  /**
   * Gets or sets the codeHash.
   */
  codeHash?: string | null;

  /**
   * Gets or sets the storageUsage.
   */
  storageUsage?: number;

  /**
   * Gets or sets the storagePaidAt.
   */
  storagePaidAt?: number;

  /**
   * Gets or sets the blockHeight.
   */
  blockHeight?: number;

  /**
   * Gets or sets the blockHash.
   */
  blockHash?: string | null;

}

/**
 * Represents NearCreateAccountRequest.
 */
export interface NearCreateAccountRequest {
  /**
   * Gets or sets the networkReference.
   */
  networkReference?: string | null;

  /**
   * Gets or sets the signedTransactionBase64.
   */
  signedTransactionBase64?: string | null;

}

/**
 * Represents NearDeleteAccountRequest.
 */
export interface NearDeleteAccountRequest {
  /**
   * Gets or sets the networkReference.
   */
  networkReference?: string | null;

  /**
   * Gets or sets the signedTransactionBase64.
   */
  signedTransactionBase64?: string | null;

}

/**
 * Represents NearEstimateFeeRequest.
 */
export interface NearEstimateFeeRequest {
  /**
   * Gets or sets the networkReference.
   */
  networkReference?: string | null;

  /**
   * Gets or sets the gasUnits.
   */
  gasUnits?: number;

}

/**
 * Represents NearEstimateFeeResponse.
 */
export interface NearEstimateFeeResponse {
  /**
   * Gets or sets the estimatedFee.
   */
  estimatedFee?: number | null;

  /**
   * Gets or sets the gasPrice.
   */
  gasPrice?: number | null;

}

/**
 * Represents NearGetNativeBalanceResponse.
 */
export interface NearGetNativeBalanceResponse {
  /**
   * Gets or sets the balance.
   */
  balance?: number | null;

}

/**
 * Represents NearNativeTransferRequest.
 */
export interface NearNativeTransferRequest {
  /**
   * Gets or sets the networkReference.
   */
  networkReference?: string | null;

  /**
   * Gets or sets the signedTransactionBase64.
   */
  signedTransactionBase64?: string | null;

}

/**
 * Represents NearTransactionResponse.
 */
export interface NearTransactionResponse {
  /**
   * Gets or sets the transactionHash.
   */
  transactionHash?: string | null;

  /**
   * Gets or sets the signerAccountId.
   */
  signerAccountId?: string | null;

  /**
   * Gets or sets the receiverAccountId.
   */
  receiverAccountId?: string | null;

  /**
   * Gets or sets the finalExecutionStatus.
   */
  finalExecutionStatus?: string | null;

}

/**
 * Represents NearTransactionStatusResponse.
 */
export interface NearTransactionStatusResponse {
  /**
   * Gets or sets the transactionHash.
   */
  transactionHash?: string | null;

  /**
   * Gets or sets the signerAccountId.
   */
  signerAccountId?: string | null;

  /**
   * Gets or sets the finalExecutionStatus.
   */
  finalExecutionStatus?: string | null;

  /**
   * Gets or sets the blockHash.
   */
  blockHash?: string | null;

}

/**
 * Represents PolkadotAccountInfoResponse.
 */
export interface PolkadotAccountInfoResponse {
  /**
   * Gets or sets the nonce.
   */
  nonce?: string | null;

  /**
   * Gets or sets the free.
   */
  free?: number | null;

  /**
   * Gets or sets the reserved.
   */
  reserved?: number | null;

  /**
   * Gets or sets the miscFrozen.
   */
  miscFrozen?: number | null;

  /**
   * Gets or sets the feeFrozen.
   */
  feeFrozen?: number | null;

  /**
   * Gets or sets the consumers.
   */
  consumers?: string | null;

  /**
   * Gets or sets the providers.
   */
  providers?: string | null;

  /**
   * Gets or sets the sufficients.
   */
  sufficients?: string | null;

}

/**
 * Represents PolkadotEstimateFeeRequest.
 */
export interface PolkadotEstimateFeeRequest {
  /**
   * Gets or sets the networkReference.
   */
  networkReference?: string | null;

  /**
   * Gets or sets the signedExtrinsicHex.
   */
  signedExtrinsicHex?: string | null;

}

/**
 * Represents PolkadotEstimateFeeResponse.
 */
export interface PolkadotEstimateFeeResponse {
  /**
   * Gets or sets the estimatedFee.
   */
  estimatedFee?: number | null;

}

/**
 * Represents PolkadotGetNativeBalanceResponse.
 */
export interface PolkadotGetNativeBalanceResponse {
  /**
   * Gets or sets the balance.
   */
  balance?: number | null;

}

/**
 * Represents PolkadotTransactionResponse.
 */
export interface PolkadotTransactionResponse {
  /**
   * Gets or sets the transactionHash.
   */
  transactionHash?: string | null;

}

/**
 * Represents PolkadotTransactionStatusResponse.
 */
export interface PolkadotTransactionStatusResponse {
  /**
   * Gets or sets the transactionHash.
   */
  transactionHash?: string | null;

  /**
   * Gets or sets the isFound.
   */
  isFound?: boolean;

  /**
   * Gets or sets the isPending.
   */
  isPending?: boolean;

  /**
   * Gets or sets the blockHash.
   */
  blockHash?: string | null;

  /**
   * Gets or sets the blockNumber.
   */
  blockNumber?: number | null;

}

/**
 * Represents PolkadotTransferRequest.
 */
export interface PolkadotTransferRequest {
  /**
   * Gets or sets the networkReference.
   */
  networkReference?: string | null;

  /**
   * Gets or sets the signedExtrinsicHex.
   */
  signedExtrinsicHex?: string | null;

}

/**
 * Represents RippleAccountInfoResponse.
 */
export interface RippleAccountInfoResponse {
  /**
   * Gets or sets the account.
   */
  account?: string | null;

  /**
   * Gets or sets the balance.
   */
  balance?: number | null;

  /**
   * Gets or sets the sequence.
   */
  sequence?: number;

  /**
   * Gets or sets the ownerCount.
   */
  ownerCount?: number;

  /**
   * Gets or sets the previousTransactionLedger.
   */
  previousTransactionLedger?: number | null;

  /**
   * Gets or sets the previousTransactionId.
   */
  previousTransactionId?: string | null;

  /**
   * Gets or sets the validated.
   */
  validated?: boolean;

}

/**
 * Represents RippleEstimateFeeRequest.
 */
export interface RippleEstimateFeeRequest {
  /**
   * Gets or sets the networkReference.
   */
  networkReference?: string | null;

}

/**
 * Represents RippleEstimateFeeResponse.
 */
export interface RippleEstimateFeeResponse {
  /**
   * Gets or sets the openLedgerFee.
   */
  openLedgerFee?: number | null;

  /**
   * Gets or sets the minimumFee.
   */
  minimumFee?: number | null;

  /**
   * Gets or sets the medianFee.
   */
  medianFee?: number | null;

}

/**
 * Represents RippleGetNativeBalanceResponse.
 */
export interface RippleGetNativeBalanceResponse {
  /**
   * Gets or sets the balance.
   */
  balance?: number | null;

}

/**
 * Represents RippleTransactionResponse.
 */
export interface RippleTransactionResponse {
  /**
   * Gets or sets the transactionHash.
   */
  transactionHash?: string | null;

  /**
   * Gets or sets the engineResult.
   */
  engineResult?: string | null;

  /**
   * Gets or sets the engineResultMessage.
   */
  engineResultMessage?: string | null;

  /**
   * Gets or sets the accepted.
   */
  accepted?: boolean;

}

/**
 * Represents RippleTransactionStatusResponse.
 */
export interface RippleTransactionStatusResponse {
  /**
   * Gets or sets the transactionHash.
   */
  transactionHash?: string | null;

  /**
   * Gets or sets the isFound.
   */
  isFound?: boolean;

  /**
   * Gets or sets the isPending.
   */
  isPending?: boolean;

  /**
   * Gets or sets the isValidated.
   */
  isValidated?: boolean;

  /**
   * Gets or sets the ledgerIndex.
   */
  ledgerIndex?: number | null;

  /**
   * Gets or sets the ledgerHash.
   */
  ledgerHash?: string | null;

  /**
   * Gets or sets the transactionResultCode.
   */
  transactionResultCode?: string | null;

  /**
   * Gets or sets the transactionResultMessage.
   */
  transactionResultMessage?: string | null;

}

/**
 * Represents RippleTransferRequest.
 */
export interface RippleTransferRequest {
  /**
   * Gets or sets the networkReference.
   */
  networkReference?: string | null;

  /**
   * Gets or sets the signedTransactionBlobHex.
   */
  signedTransactionBlobHex?: string | null;

}

/**
 * Represents SolanaAccountInfoResponse.
 */
export interface SolanaAccountInfoResponse {
  /**
   * Gets or sets the address.
   */
  address?: string | null;

  /**
   * Gets or sets the lamports.
   */
  lamports?: number | null;

  /**
   * Gets or sets the owner.
   */
  owner?: string | null;

  /**
   * Gets or sets the executable.
   */
  executable?: boolean;

  /**
   * Gets or sets the rentEpoch.
   */
  rentEpoch?: number;

  /**
   * Gets or sets the space.
   */
  space?: number | null;

}

/**
 * Represents SolanaEstimateFeeRequest.
 */
export interface SolanaEstimateFeeRequest {
  /**
   * Gets or sets the networkReference.
   */
  networkReference?: string | null;

  /**
   * Gets or sets the messageBase64.
   */
  messageBase64?: string | null;

}

/**
 * Represents SolanaEstimateFeeResponse.
 */
export interface SolanaEstimateFeeResponse {
  /**
   * Gets or sets the estimatedFee.
   */
  estimatedFee?: number | null;

}

/**
 * Represents SolanaGetNativeBalanceResponse.
 */
export interface SolanaGetNativeBalanceResponse {
  /**
   * Gets or sets the balance.
   */
  balance?: number | null;

}

/**
 * Represents SolanaNativeTransferRequest.
 */
export interface SolanaNativeTransferRequest {
  /**
   * Gets or sets the networkReference.
   */
  networkReference?: string | null;

  /**
   * Gets or sets the signedTransactionBase64.
   */
  signedTransactionBase64?: string | null;

}

/**
 * Represents SolanaTransactionResponse.
 */
export interface SolanaTransactionResponse {
  /**
   * Gets or sets the signature.
   */
  signature?: string | null;

}

/**
 * Represents SolanaTransactionStatusResponse.
 */
export interface SolanaTransactionStatusResponse {
  /**
   * Gets or sets the signature.
   */
  signature?: string | null;

  /**
   * Gets or sets the isFound.
   */
  isFound?: boolean;

  /**
   * Gets or sets the confirmationStatus.
   */
  confirmationStatus?: string | null;

  /**
   * Gets or sets the slot.
   */
  slot?: number | null;

  /**
   * Gets or sets the hasError.
   */
  hasError?: boolean;

  /**
   * Gets or sets the errorMessage.
   */
  errorMessage?: string | null;

}

/**
 * Represents StellarAccountInfoResponse.
 */
export interface StellarAccountInfoResponse {
  /**
   * Gets or sets the address.
   */
  address?: string | null;

  /**
   * Gets or sets the sequence.
   */
  sequence?: number;

  /**
   * Gets or sets the nativeBalance.
   */
  nativeBalance?: number | null;

  /**
   * Gets or sets the balances.
   */
  balances?: Array<StellarAssetBalanceDto> | null;

}

/**
 * Represents StellarAssetBalanceDto.
 */
export interface StellarAssetBalanceDto {
  /**
   * Gets or sets the assetType.
   */
  assetType?: string | null;

  /**
   * Gets or sets the assetCode.
   */
  assetCode?: string | null;

  /**
   * Gets or sets the assetIssuer.
   */
  assetIssuer?: string | null;

  /**
   * Gets or sets the balance.
   */
  balance?: string | null;

}

/**
 * Represents StellarEstimateFeeResponse.
 */
export interface StellarEstimateFeeResponse {
  /**
   * Gets or sets the baseFee.
   */
  baseFee?: number | null;

  /**
   * Gets or sets the p10Fee.
   */
  p10Fee?: number | null;

  /**
   * Gets or sets the p50Fee.
   */
  p50Fee?: number | null;

  /**
   * Gets or sets the p95Fee.
   */
  p95Fee?: number | null;

}

/**
 * Represents StellarGetNativeBalanceResponse.
 */
export interface StellarGetNativeBalanceResponse {
  /**
   * Gets or sets the balance.
   */
  balance?: number | null;

}

/**
 * Represents StellarNativeTransferRequest.
 */
export interface StellarNativeTransferRequest {
  /**
   * Gets or sets the networkReference.
   */
  networkReference?: string | null;

  /**
   * Gets or sets the signedTransactionXdrBase64.
   */
  signedTransactionXdrBase64?: string | null;

}

/**
 * Represents StellarTransactionResponse.
 */
export interface StellarTransactionResponse {
  /**
   * Gets or sets the transactionHash.
   */
  transactionHash?: string | null;

  /**
   * Gets or sets the isSuccessful.
   */
  isSuccessful?: boolean;

  /**
   * Gets or sets the ledger.
   */
  ledger?: string | null;

}

/**
 * Represents StellarTransactionStatusResponse.
 */
export interface StellarTransactionStatusResponse {
  /**
   * Gets or sets the transactionHash.
   */
  transactionHash?: string | null;

  /**
   * Gets or sets the isFound.
   */
  isFound?: boolean;

  /**
   * Gets or sets the isSuccessful.
   */
  isSuccessful?: boolean;

  /**
   * Gets or sets the ledger.
   */
  ledger?: string | null;

  /**
   * Gets or sets the resultXdr.
   */
  resultXdr?: string | null;

}

/**
 * Represents SuiAccountInfoResponse.
 */
export interface SuiAccountInfoResponse {
  /**
   * Gets or sets the address.
   */
  address?: string | null;

  /**
   * Gets or sets the totalBalance.
   */
  totalBalance?: number | null;

  /**
   * Gets or sets the coinObjectCount.
   */
  coinObjectCount?: number;

  /**
   * Gets or sets the hasLockedBalance.
   */
  hasLockedBalance?: boolean;

}

/**
 * Represents SuiEstimateFeeRequest.
 */
export interface SuiEstimateFeeRequest {
  /**
   * Gets or sets the networkReference.
   */
  networkReference?: string | null;

}

/**
 * Represents SuiEstimateFeeResponse.
 */
export interface SuiEstimateFeeResponse {
  /**
   * Gets or sets the referenceGasPrice.
   */
  referenceGasPrice?: number | null;

}

/**
 * Represents SuiGetNativeBalanceResponse.
 */
export interface SuiGetNativeBalanceResponse {
  /**
   * Gets or sets the balance.
   */
  balance?: number | null;

}

/**
 * Represents SuiNativeTransferRequest.
 */
export interface SuiNativeTransferRequest {
  /**
   * Gets or sets the networkReference.
   */
  networkReference?: string | null;

  /**
   * Gets or sets the transactionBlockBase64.
   */
  transactionBlockBase64?: string | null;

  /**
   * Gets or sets the signaturesBase64.
   */
  signaturesBase64?: Array<string> | null;

  /**
   * Gets or sets the requestType.
   */
  requestType?: string | null;

}

/**
 * Represents SuiTransactionResponse.
 */
export interface SuiTransactionResponse {
  /**
   * Gets or sets the digest.
   */
  digest?: string | null;

}

/**
 * Represents SuiTransactionStatusResponse.
 */
export interface SuiTransactionStatusResponse {
  /**
   * Gets or sets the digest.
   */
  digest?: string | null;

  /**
   * Gets or sets the isFound.
   */
  isFound?: boolean;

  /**
   * Gets or sets the isSuccess.
   */
  isSuccess?: boolean;

  /**
   * Gets or sets the status.
   */
  status?: string | null;

  /**
   * Gets or sets the errorMessage.
   */
  errorMessage?: string | null;

  /**
   * Gets or sets the checkpoint.
   */
  checkpoint?: string | null;

  /**
   * Gets or sets the timestampMs.
   */
  timestampMs?: number | null;

}

/**
 * Represents TonAccountInfoResponse.
 */
export interface TonAccountInfoResponse {
  /**
   * Gets or sets the address.
   */
  address?: string | null;

  /**
   * Gets or sets the state.
   */
  state?: string | null;

  /**
   * Gets or sets the nativeBalance.
   */
  nativeBalance?: number | null;

  /**
   * Gets or sets the lastTransactionHash.
   */
  lastTransactionHash?: string | null;

  /**
   * Gets or sets the lastTransactionLt.
   */
  lastTransactionLt?: string | null;

}

/**
 * Represents TonEstimateFeeRequest.
 */
export interface TonEstimateFeeRequest {
  /**
   * Gets or sets the networkReference.
   */
  networkReference?: string | null;

  /**
   * Gets or sets the address.
   */
  address?: string | null;

  /**
   * Gets or sets the bodyBoc.
   */
  bodyBoc?: string | null;

  /**
   * Gets or sets the initCodeBoc.
   */
  initCodeBoc?: string | null;

  /**
   * Gets or sets the initDataBoc.
   */
  initDataBoc?: string | null;

  /**
   * Gets or sets the ignoreCheckSignature.
   */
  ignoreCheckSignature?: boolean;

}

/**
 * Represents TonEstimateFeeResponse.
 */
export interface TonEstimateFeeResponse {
  /**
   * Gets or sets the estimatedFee.
   */
  estimatedFee?: number | null;

  /**
   * Gets or sets the inForwardFee.
   */
  inForwardFee?: number | null;

  /**
   * Gets or sets the storageFee.
   */
  storageFee?: number | null;

  /**
   * Gets or sets the gasFee.
   */
  gasFee?: number | null;

  /**
   * Gets or sets the forwardFee.
   */
  forwardFee?: number | null;

}

/**
 * Represents TonGetNativeBalanceResponse.
 */
export interface TonGetNativeBalanceResponse {
  /**
   * Gets or sets the balance.
   */
  balance?: number | null;

}

/**
 * Represents TonNativeTransferRequest.
 */
export interface TonNativeTransferRequest {
  /**
   * Gets or sets the networkReference.
   */
  networkReference?: string | null;

  /**
   * Gets or sets the signedTransactionBocBase64.
   */
  signedTransactionBocBase64?: string | null;

}

/**
 * Represents TonTransactionResponse.
 */
export interface TonTransactionResponse {
  /**
   * Gets or sets the transactionHash.
   */
  transactionHash?: string | null;

  /**
   * Gets or sets the isAccepted.
   */
  isAccepted?: boolean;

}

/**
 * Represents TonTransactionStatusResponse.
 */
export interface TonTransactionStatusResponse {
  /**
   * Gets or sets the transactionHash.
   */
  transactionHash?: string | null;

  /**
   * Gets or sets the isFound.
   */
  isFound?: boolean;

  /**
   * Gets or sets the matchedHash.
   */
  matchedHash?: string | null;

  /**
   * Gets or sets the lt.
   */
  lt?: string | null;

  /**
   * Gets or sets the unixTime.
   */
  unixTime?: number | null;

}

/**
 * Represents TronAccountInfoResponse.
 */
export interface TronAccountInfoResponse {
  /**
   * Gets or sets the address.
   */
  address?: string | null;

  /**
   * Gets or sets the state.
   */
  state?: string | null;

  /**
   * Gets or sets the nativeBalance.
   */
  nativeBalance?: number | null;

  /**
   * Gets or sets the lastOperationUnixTime.
   */
  lastOperationUnixTime?: number | null;

}

/**
 * Represents TronEstimateFeeRequest.
 */
export interface TronEstimateFeeRequest {
  /**
   * Gets or sets the networkReference.
   */
  networkReference?: string | null;

}

/**
 * Represents TronEstimateFeeResponse.
 */
export interface TronEstimateFeeResponse {
  /**
   * Gets or sets the transactionFee.
   */
  transactionFee?: number | null;

  /**
   * Gets or sets the energyFee.
   */
  energyFee?: number | null;

}

/**
 * Represents TronGetNativeBalanceResponse.
 */
export interface TronGetNativeBalanceResponse {
  /**
   * Gets or sets the balance.
   */
  balance?: number | null;

}

/**
 * Represents TronNativeTransferRequest.
 */
export interface TronNativeTransferRequest {
  /**
   * Gets or sets the networkReference.
   */
  networkReference?: string | null;

  /**
   * Gets or sets the signedTransactionHex.
   */
  signedTransactionHex?: string | null;

}

/**
 * Represents TronTransactionResponse.
 */
export interface TronTransactionResponse {
  /**
   * Gets or sets the transactionHash.
   */
  transactionHash?: string | null;

  /**
   * Gets or sets the isAccepted.
   */
  isAccepted?: boolean;

  /**
   * Gets or sets the resultCode.
   */
  resultCode?: string | null;

  /**
   * Gets or sets the resultMessage.
   */
  resultMessage?: string | null;

}

/**
 * Represents TronTransactionStatusResponse.
 */
export interface TronTransactionStatusResponse {
  /**
   * Gets or sets the transactionHash.
   */
  transactionHash?: string | null;

  /**
   * Gets or sets the isFound.
   */
  isFound?: boolean;

  /**
   * Gets or sets the isPending.
   */
  isPending?: boolean;

  /**
   * Gets or sets the isSucceeded.
   */
  isSucceeded?: boolean;

  /**
   * Gets or sets the blockNumber.
   */
  blockNumber?: number | null;

  /**
   * Gets or sets the blockTimestamp.
   */
  blockTimestamp?: number | null;

  /**
   * Gets or sets the resultCode.
   */
  resultCode?: string | null;

  /**
   * Gets or sets the resultMessage.
   */
  resultMessage?: string | null;

}

/**
 * Represents UpdateBlockchainNetworkRequest.
 */
export interface UpdateBlockchainNetworkRequest {
  /**
   * Gets or sets the name.
   */
  name?: string | null;

  /**
   * Gets or sets the blockchainType.
   */
  blockchainType?: BlockchainType;

  /**
   * Gets or sets the rpcUrl.
   */
  rpcUrl?: string | null;

  /**
   * Gets or sets the rpcAuth.
   */
  rpcAuth?: string | null;

  /**
   * Gets or sets the chainIdentifier.
   */
  chainIdentifier?: string | null;

  /**
   * Gets or sets the nativeCoinDecimals.
   */
  nativeCoinDecimals?: number;

  /**
   * Gets or sets the evmUseLegacyTransaction.
   */
  evmUseLegacyTransaction?: boolean | null;

  /**
   * Gets or sets the evmCalculateGasIfNotSet.
   */
  evmCalculateGasIfNotSet?: boolean | null;

}

/**
 * Represents UtxoFeePolicyDto.
 */
export interface UtxoFeePolicyDto {
  /**
   * Gets or sets the feeRateSatoshiPerByte.
   */
  feeRateSatoshiPerByte?: BigInteger;

  /**
   * Gets or sets the absoluteFeeSatoshi.
   */
  absoluteFeeSatoshi?: BigInteger;

}

/**
 * Represents UtxoGetNativeBalanceResponse.
 */
export interface UtxoGetNativeBalanceResponse {
  /**
   * Gets or sets the balance.
   */
  balance?: number | null;

  /**
   * Gets or sets the unconfirmedBalance.
   */
  unconfirmedBalance?: number | null;

}

/**
 * Represents UtxoListUnspentResponse.
 */
export interface UtxoListUnspentResponse {
  /**
   * Gets or sets the outputs.
   */
  outputs?: Array<UtxoUnspentOutput> | null;

}

/**
 * Represents UtxoNativeTransferBroadcastRequest.
 */
export interface UtxoNativeTransferBroadcastRequest {
  /**
   * Gets or sets the networkReference.
   */
  networkReference?: string | null;

  /**
   * Gets or sets the signedTransactionHex.
   */
  signedTransactionHex?: string | null;

}

/**
 * Represents UtxoNativeTransferSignRequest.
 */
export interface UtxoNativeTransferSignRequest {
  /**
   * Gets or sets the networkReference.
   */
  networkReference?: string | null;

  /**
   * Gets or sets the signerWallet.
   */
  signerWallet?: string | null;

  /**
   * Gets or sets the transactionHex.
   */
  transactionHex?: string | null;

}

/**
 * Represents UtxoNativeTransferSignResponse.
 */
export interface UtxoNativeTransferSignResponse {
  /**
   * Gets or sets the signedTransactionHex.
   */
  signedTransactionHex?: string | null;

}

/**
 * Represents UtxoNativeTransferSimpleRequest.
 */
export interface UtxoNativeTransferSimpleRequest {
  /**
   * Gets or sets the networkReference.
   */
  networkReference?: string | null;

  /**
   * Gets or sets the from.
   */
  from?: string | null;

  /**
   * Gets or sets the toAddress.
   */
  toAddress?: string | null;

  /**
   * Gets or sets the amount.
   */
  amount?: number | null;

  /**
   * Gets or sets the feePolicy.
   */
  feePolicy?: UtxoFeePolicyDto;

  /**
   * Gets or sets the changeAddress.
   */
  changeAddress?: string | null;

}

/**
 * Represents UtxoTransactionResponse.
 */
export interface UtxoTransactionResponse {
  /**
   * Gets or sets the transactionId.
   */
  transactionId?: string | null;

}

/**
 * Represents UtxoUnspentOutput.
 */
export interface UtxoUnspentOutput {
  /**
   * Gets or sets the transactionId.
   */
  transactionId?: string | null;

  /**
   * Gets or sets the outputIndex.
   */
  outputIndex?: number;

  /**
   * Gets or sets the amount.
   */
  amount?: number | null;

  /**
   * Gets or sets the address.
   */
  address?: string | null;

  /**
   * Gets or sets the confirmations.
   */
  confirmations?: number;

  /**
   * Gets or sets the scriptPubKey.
   */
  scriptPubKey?: string | null;

  /**
   * Gets or sets the publicKey.
   */
  publicKey?: string | null;

}

/**
 * Represents WalletAddressDto.
 */
export interface WalletAddressDto {
  /**
   * Gets or sets the id.
   */
  id?: string;

  /**
   * Gets or sets the blockchainType.
   */
  blockchainType?: BlockchainType;

  /**
   * Gets or sets the publicAddress.
   */
  publicAddress?: string | null;

  /**
   * Gets or sets the publicKey.
   */
  publicKey?: string | null;

}

/**
 * Represents WalletApiKeyDto.
 */
export interface WalletApiKeyDto {
  /**
   * Gets or sets the id.
   */
  id?: string;

  /**
   * Gets or sets the name.
   */
  name?: string | null;

  /**
   * Gets or sets the hashApiKeyHex.
   */
  hashApiKeyHex?: string | null;

  /**
   * Gets or sets the createdAt.
   */
  createdAt?: string;

  /**
   * Gets or sets the updatedAt.
   */
  updatedAt?: string;

}

/**
 * Represents WalletApiKeyListItemForUserDto.
 */
export interface WalletApiKeyListItemForUserDto {
  /**
   * Gets or sets the id.
   */
  id?: string;

  /**
   * Gets or sets the name.
   */
  name?: string | null;

}

/**
 * Represents WalletDto.
 */
export interface WalletDto {
  /**
   * Gets or sets the id.
   */
  id?: string;

  /**
   * Gets or sets the name.
   */
  name?: string | null;

  /**
   * Gets or sets the owner.
   */
  owner?: WalletApiKeyDto;

  /**
   * Gets or sets the parentWalletId.
   */
  parentWalletId?: string | null;

  /**
   * Gets or sets the createdAt.
   */
  createdAt?: string;

  /**
   * Gets or sets the updatedAt.
   */
  updatedAt?: string;

}

/**
 * Represents WalletListItemDto.
 */
export interface WalletListItemDto {
  /**
   * Gets or sets the id.
   */
  id?: string;

  /**
   * Gets or sets the name.
   */
  name?: string | null;

  /**
   * Gets or sets the owner.
   */
  owner?: WalletApiKeyListItemForUserDto;

  /**
   * Gets or sets the parentWalletId.
   */
  parentWalletId?: string | null;

  /**
   * Gets or sets the createdAt.
   */
  createdAt?: string;

  /**
   * Gets or sets the updatedAt.
   */
  updatedAt?: string;

}

/**
 * Represents WalletListItemDtoPagedResult.
 */
export interface WalletListItemDtoPagedResult {
  /**
   * Gets or sets the totalItemsCount.
   */
  totalItemsCount?: number;

  /**
   * Gets or sets the items.
   */
  items?: Array<WalletListItemDto> | null;

}
