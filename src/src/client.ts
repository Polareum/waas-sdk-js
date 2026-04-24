import type * as Models from './types';
import { BaseHttpClient, type HttpRequestConfig, type WaasClientOptions, type WaasRequestOptions } from './http';

/**
 * Parameters for admin.networks.listNetworks.
 */
export interface AdminNetworksListNetworksParams {
  /**
   * Gets or sets the query parameter 'Name'.
   */
  Name?: string;

  /**
   * Gets or sets the query parameter 'PartialName'.
   */
  PartialName?: string;

  /**
   * Gets or sets the query parameter 'BlockchainTypes'.
   */
  BlockchainTypes?: Array<Models.BlockchainType>;

  /**
   * Gets or sets the query parameter 'Page'.
   */
  Page?: number;

  /**
   * Gets or sets the query parameter 'PageSize'.
   */
  PageSize?: number;

  /**
   * Gets or sets the query parameter 'OrderBy'.
   */
  OrderBy?: string;

}

/**
 * Parameters for admin.networks.addNetwork.
 */
export interface AdminNetworksAddNetworkParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.AddBlockchainNetworkRequest;

}

/**
 * Parameters for admin.networks.updateNetwork.
 */
export interface AdminNetworksUpdateNetworkParams {
  /**
   * Gets or sets the query parameter 'referemce'.
   */
  referemce?: string;

  /**
   * Gets or sets the request body payload.
   */
  body?: Models.UpdateBlockchainNetworkRequest;

}

/**
 * Parameters for admin.networks.deleteNetwork.
 */
export interface AdminNetworksDeleteNetworkParams {
  /**
   * Gets or sets the query parameter 'reference'.
   */
  reference?: string;

}

/**
 * Parameters for admin.networks.find.
 */
export interface AdminNetworksFindParams {
  /**
   * Gets or sets the query parameter 'reference'.
   */
  reference?: string;

}

/**
 * Parameters for admin.wallets.listWallets.
 */
export interface AdminWalletsListWalletsParams {
  /**
   * Gets or sets the query parameter 'ApiKeyId'.
   */
  ApiKeyId?: string;

  /**
   * Gets or sets the query parameter 'Name'.
   */
  Name?: string;

  /**
   * Gets or sets the query parameter 'PartialName'.
   */
  PartialName?: string;

  /**
   * Gets or sets the query parameter 'Page'.
   */
  Page?: number;

  /**
   * Gets or sets the query parameter 'PageSize'.
   */
  PageSize?: number;

  /**
   * Gets or sets the query parameter 'OrderBy'.
   */
  OrderBy?: string;

}

/**
 * Parameters for admin.wallets.deleteWallet.
 */
export interface AdminWalletsDeleteWalletParams {
  /**
   * Gets or sets the query parameter 'id'.
   */
  id?: string;

}

/**
 * Parameters for networks.listNetworks.
 */
export interface NetworksListNetworksParams {
  /**
   * Gets or sets the query parameter 'Name'.
   */
  Name?: string;

  /**
   * Gets or sets the query parameter 'PartialName'.
   */
  PartialName?: string;

  /**
   * Gets or sets the query parameter 'BlockchainTypes'.
   */
  BlockchainTypes?: Array<Models.BlockchainType>;

  /**
   * Gets or sets the query parameter 'Page'.
   */
  Page?: number;

  /**
   * Gets or sets the query parameter 'PageSize'.
   */
  PageSize?: number;

  /**
   * Gets or sets the query parameter 'OrderBy'.
   */
  OrderBy?: string;

}

/**
 * Parameters for networks.find.
 */
export interface NetworksFindParams {
  /**
   * Gets or sets the query parameter 'reference'.
   */
  reference?: string;

}

/**
 * Parameters for cardano.nativeBalance.
 */
export interface CardanoNativeBalanceParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'Address'.
   */
  Address?: string;

}

/**
 * Parameters for cardano.accountInfo.
 */
export interface CardanoAccountInfoParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'Address'.
   */
  Address?: string;

}

/**
 * Parameters for cardano.estimateFee.
 */
export interface CardanoEstimateFeeParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.CardanoEstimateFeeRequest;

}

/**
 * Parameters for cardano.transfer.
 */
export interface CardanoTransferParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.CardanoTransferRequest;

}

/**
 * Parameters for cardano.transactionStatus.
 */
export interface CardanoTransactionStatusParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'TransactionHash'.
   */
  TransactionHash?: string;

}

/**
 * Parameters for evm.erc1155.balanceOf.
 */
export interface EvmErc1155BalanceOfParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'TokenAddress'.
   */
  TokenAddress?: string;

  /**
   * Gets or sets the query parameter 'Account'.
   */
  Account?: string;

  /**
   * Gets or sets the query parameter 'TokenId'.
   */
  TokenId?: Models.BigInteger;

}

/**
 * Parameters for evm.erc1155.balanceOfBatch.
 */
export interface EvmErc1155BalanceOfBatchParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'TokenAddress'.
   */
  TokenAddress?: string;

  /**
   * Gets or sets the query parameter 'Accounts'.
   */
  Accounts?: Array<string>;

  /**
   * Gets or sets the query parameter 'TokenIds'.
   */
  TokenIds?: Array<Models.BigInteger>;

}

/**
 * Parameters for evm.erc1155.mint.
 */
export interface EvmErc1155MintParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.Erc1155MintRequest;

}

/**
 * Parameters for evm.erc1155.mintBatch.
 */
export interface EvmErc1155MintBatchParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.Erc1155MintBatchRequest;

}

/**
 * Parameters for evm.erc1155.safeTransferFrom.
 */
export interface EvmErc1155SafeTransferFromParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.Erc1155SafeTransferFromRequest;

}

/**
 * Parameters for evm.erc1155.batchSafeTransferFrom.
 */
export interface EvmErc1155BatchSafeTransferFromParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.Erc1155BatchSafeTransferFromRequest;

}

/**
 * Parameters for evm.erc1155.burn.
 */
export interface EvmErc1155BurnParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.EvmBurnRequest;

}

/**
 * Parameters for evm.erc1155.pause.
 */
export interface EvmErc1155PauseParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.EvmPauseRequest;

}

/**
 * Parameters for evm.erc1155.unpause.
 */
export interface EvmErc1155UnpauseParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.EvmUnpauseRequest;

}

/**
 * Parameters for evm.erc20.balanceOf.
 */
export interface EvmErc20BalanceOfParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'TokenAddress'.
   */
  TokenAddress?: string;

  /**
   * Gets or sets the query parameter 'Address'.
   */
  Address?: string;

}

/**
 * Parameters for evm.erc20.allowance.
 */
export interface EvmErc20AllowanceParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'TokenAddress'.
   */
  TokenAddress?: string;

  /**
   * Gets or sets the query parameter 'OwnerAddress'.
   */
  OwnerAddress?: string;

  /**
   * Gets or sets the query parameter 'SpenderAddress'.
   */
  SpenderAddress?: string;

}

/**
 * Parameters for evm.erc20.approve.
 */
export interface EvmErc20ApproveParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.Erc20ApproveRequest;

}

/**
 * Parameters for evm.erc20.mint.
 */
export interface EvmErc20MintParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.Erc20MintRequest;

}

/**
 * Parameters for evm.erc20.totalSupply.
 */
export interface EvmErc20TotalSupplyParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'TokenAddress'.
   */
  TokenAddress?: string;

}

/**
 * Parameters for evm.erc20.transfer.
 */
export interface EvmErc20TransferParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.Erc20TransferRequest;

}

/**
 * Parameters for evm.erc20.transferFrom.
 */
export interface EvmErc20TransferFromParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.Erc20TransferFromRequest;

}

/**
 * Parameters for evm.erc20.burn.
 */
export interface EvmErc20BurnParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.EvmBurnRequest;

}

/**
 * Parameters for evm.erc20.pause.
 */
export interface EvmErc20PauseParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.EvmPauseRequest;

}

/**
 * Parameters for evm.erc20.unpause.
 */
export interface EvmErc20UnpauseParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.EvmUnpauseRequest;

}

/**
 * Parameters for evm.erc721.balanceOf.
 */
export interface EvmErc721BalanceOfParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'TokenAddress'.
   */
  TokenAddress?: string;

  /**
   * Gets or sets the query parameter 'Address'.
   */
  Address?: string;

}

/**
 * Parameters for evm.erc721.ownerOf.
 */
export interface EvmErc721OwnerOfParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'TokenAddress'.
   */
  TokenAddress?: string;

  /**
   * Gets or sets the query parameter 'TokenId'.
   */
  TokenId?: Models.BigInteger;

}

/**
 * Parameters for evm.erc721.getApproved.
 */
export interface EvmErc721GetApprovedParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'TokenAddress'.
   */
  TokenAddress?: string;

  /**
   * Gets or sets the query parameter 'WalletReference'.
   */
  WalletReference?: string;

  /**
   * Gets or sets the query parameter 'ToAddress'.
   */
  ToAddress?: string;

  /**
   * Gets or sets the query parameter 'TokenId'.
   */
  TokenId?: Models.BigInteger;

  /**
   * Gets or sets the query parameter 'GasPolicy.Legacy_GasPriceGwei'.
   */
  "GasPolicy.Legacy_GasPriceGwei"?: Models.BigInteger;

  /**
   * Gets or sets the query parameter 'GasPolicy.Legacy_GasLimit'.
   */
  "GasPolicy.Legacy_GasLimit"?: Models.BigInteger;

  /**
   * Gets or sets the query parameter 'GasPolicy.EIP1599_MaxFeePerGas'.
   */
  "GasPolicy.EIP1599_MaxFeePerGas"?: Models.BigInteger;

  /**
   * Gets or sets the query parameter 'GasPolicy.EIP1599_MaxPriorityFeePerGas'.
   */
  "GasPolicy.EIP1599_MaxPriorityFeePerGas"?: Models.BigInteger;

  /**
   * Gets or sets the query parameter 'GasPolicy.IsLegacy'.
   */
  "GasPolicy.IsLegacy"?: boolean;

  /**
   * Gets or sets the query parameter 'GasPolicy.Is1599'.
   */
  "GasPolicy.Is1599"?: boolean;

}

/**
 * Parameters for evm.erc721.transferFrom.
 */
export interface EvmErc721TransferFromParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.Erc721TransferFromRequest;

}

/**
 * Parameters for evm.erc721.safeTransferFrom.
 */
export interface EvmErc721SafeTransferFromParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.Erc721SafeTransferFromRequest;

}

/**
 * Parameters for evm.erc721.safeMint.
 */
export interface EvmErc721SafeMintParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.Erc721SafeMintRequest;

}

/**
 * Parameters for evm.erc721.burn.
 */
export interface EvmErc721BurnParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.EvmBurnRequest;

}

/**
 * Parameters for evm.erc721.pause.
 */
export interface EvmErc721PauseParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.EvmPauseRequest;

}

/**
 * Parameters for evm.erc721.unpause.
 */
export interface EvmErc721UnpauseParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.EvmUnpauseRequest;

}

/**
 * Parameters for evm.balanceOf.
 */
export interface EvmBalanceOfParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'Address'.
   */
  Address?: string;

}

/**
 * Parameters for evm.transfer.
 */
export interface EvmTransferParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.EvmNativeTransferRequest;

}

/**
 * Parameters for evm.deploy.
 */
export interface EvmDeployParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.EvmDeployRequest;

}

/**
 * Parameters for evm.burnable.burn.
 */
export interface EvmBurnableBurnParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.EvmBurnRequest;

}

/**
 * Parameters for evm.pausable.pause.
 */
export interface EvmPausablePauseParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.EvmPauseRequest;

}

/**
 * Parameters for evm.pausable.unpause.
 */
export interface EvmPausableUnpauseParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.EvmUnpauseRequest;

}

/**
 * Parameters for near.nativeBalance.
 */
export interface NearNativeBalanceParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'AccountId'.
   */
  AccountId?: string;

}

/**
 * Parameters for near.accountInfo.
 */
export interface NearAccountInfoParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'AccountId'.
   */
  AccountId?: string;

}

/**
 * Parameters for near.nativeTransfer.
 */
export interface NearNativeTransferParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.NearNativeTransferRequest;

}

/**
 * Parameters for near.transactionStatus.
 */
export interface NearTransactionStatusParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'TransactionHash'.
   */
  TransactionHash?: string;

  /**
   * Gets or sets the query parameter 'SignerAccountId'.
   */
  SignerAccountId?: string;

}

/**
 * Parameters for near.estimateFee.
 */
export interface NearEstimateFeeParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.NearEstimateFeeRequest;

}

/**
 * Parameters for near.accessKeys.
 */
export interface NearAccessKeysParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'AccountId'.
   */
  AccountId?: string;

}

/**
 * Parameters for near.createAccount.
 */
export interface NearCreateAccountParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.NearCreateAccountRequest;

}

/**
 * Parameters for near.deleteAccount.
 */
export interface NearDeleteAccountParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.NearDeleteAccountRequest;

}

/**
 * Parameters for polkadot.balanceOf.
 */
export interface PolkadotBalanceOfParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'Address'.
   */
  Address?: string;

}

/**
 * Parameters for polkadot.accountInfo.
 */
export interface PolkadotAccountInfoParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'Address'.
   */
  Address?: string;

}

/**
 * Parameters for polkadot.estimateFee.
 */
export interface PolkadotEstimateFeeParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.PolkadotEstimateFeeRequest;

}

/**
 * Parameters for polkadot.transfer.
 */
export interface PolkadotTransferParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.PolkadotTransferRequest;

}

/**
 * Parameters for polkadot.transactionStatus.
 */
export interface PolkadotTransactionStatusParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'TransactionHash'.
   */
  TransactionHash?: string;

}

/**
 * Parameters for ripple.balanceOf.
 */
export interface RippleBalanceOfParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'Address'.
   */
  Address?: string;

}

/**
 * Parameters for ripple.accountInfo.
 */
export interface RippleAccountInfoParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'Address'.
   */
  Address?: string;

}

/**
 * Parameters for ripple.estimateFee.
 */
export interface RippleEstimateFeeParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.RippleEstimateFeeRequest;

}

/**
 * Parameters for ripple.transfer.
 */
export interface RippleTransferParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.RippleTransferRequest;

}

/**
 * Parameters for ripple.transactionStatus.
 */
export interface RippleTransactionStatusParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'TransactionHash'.
   */
  TransactionHash?: string;

}

/**
 * Parameters for solana.nativeBalance.
 */
export interface SolanaNativeBalanceParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'Address'.
   */
  Address?: string;

}

/**
 * Parameters for solana.accountInfo.
 */
export interface SolanaAccountInfoParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'Address'.
   */
  Address?: string;

}

/**
 * Parameters for solana.nativeTransfer.
 */
export interface SolanaNativeTransferParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.SolanaNativeTransferRequest;

}

/**
 * Parameters for solana.estimateFee.
 */
export interface SolanaEstimateFeeParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.SolanaEstimateFeeRequest;

}

/**
 * Parameters for solana.transactionStatus.
 */
export interface SolanaTransactionStatusParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'Signature'.
   */
  Signature?: string;

}

/**
 * Parameters for stellar.nativeBalance.
 */
export interface StellarNativeBalanceParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'Address'.
   */
  Address?: string;

}

/**
 * Parameters for stellar.accountInfo.
 */
export interface StellarAccountInfoParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'Address'.
   */
  Address?: string;

}

/**
 * Parameters for stellar.nativeTransfer.
 */
export interface StellarNativeTransferParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.StellarNativeTransferRequest;

}

/**
 * Parameters for stellar.estimateFee.
 */
export interface StellarEstimateFeeParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

}

/**
 * Parameters for stellar.transactionStatus.
 */
export interface StellarTransactionStatusParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'TransactionHash'.
   */
  TransactionHash?: string;

}

/**
 * Parameters for sui.nativeBalance.
 */
export interface SuiNativeBalanceParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'Address'.
   */
  Address?: string;

}

/**
 * Parameters for sui.accountInfo.
 */
export interface SuiAccountInfoParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'Address'.
   */
  Address?: string;

}

/**
 * Parameters for sui.nativeTransfer.
 */
export interface SuiNativeTransferParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.SuiNativeTransferRequest;

}

/**
 * Parameters for sui.estimateFee.
 */
export interface SuiEstimateFeeParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.SuiEstimateFeeRequest;

}

/**
 * Parameters for sui.transactionStatus.
 */
export interface SuiTransactionStatusParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'Digest'.
   */
  Digest?: string;

}

/**
 * Parameters for ton.nativeBalance.
 */
export interface TonNativeBalanceParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'Address'.
   */
  Address?: string;

}

/**
 * Parameters for ton.accountInfo.
 */
export interface TonAccountInfoParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'Address'.
   */
  Address?: string;

}

/**
 * Parameters for ton.nativeTransfer.
 */
export interface TonNativeTransferParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.TonNativeTransferRequest;

}

/**
 * Parameters for ton.estimateFee.
 */
export interface TonEstimateFeeParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.TonEstimateFeeRequest;

}

/**
 * Parameters for ton.transactionStatus.
 */
export interface TonTransactionStatusParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'Address'.
   */
  Address?: string;

  /**
   * Gets or sets the query parameter 'TransactionHash'.
   */
  TransactionHash?: string;

  /**
   * Gets or sets the query parameter 'MaxTransactions'.
   */
  MaxTransactions?: number;

}

/**
 * Parameters for tron.nativeBalance.
 */
export interface TronNativeBalanceParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'Address'.
   */
  Address?: string;

}

/**
 * Parameters for tron.accountInfo.
 */
export interface TronAccountInfoParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'Address'.
   */
  Address?: string;

}

/**
 * Parameters for tron.nativeTransfer.
 */
export interface TronNativeTransferParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.TronNativeTransferRequest;

}

/**
 * Parameters for tron.estimateFee.
 */
export interface TronEstimateFeeParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.TronEstimateFeeRequest;

}

/**
 * Parameters for tron.transactionStatus.
 */
export interface TronTransactionStatusParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'TransactionHash'.
   */
  TransactionHash?: string;

}

/**
 * Parameters for utxo.balanceOf.
 */
export interface UtxoBalanceOfParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'Address'.
   */
  Address?: string;

}

/**
 * Parameters for utxo.listUnspent.
 */
export interface UtxoListUnspentParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'Address'.
   */
  Address?: string;

  /**
   * Gets or sets the query parameter 'MinConfirmations'.
   */
  MinConfirmations?: number;

  /**
   * Gets or sets the query parameter 'MaxConfirmations'.
   */
  MaxConfirmations?: number;

}

/**
 * Parameters for utxo.estimateFee.
 */
export interface UtxoEstimateFeeParams {
  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'TargetBlocks'.
   */
  TargetBlocks?: number;

  /**
   * Gets or sets the query parameter 'EstimateMode'.
   */
  EstimateMode?: string;

}

/**
 * Parameters for utxo.transfer.
 */
export interface UtxoTransferParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.UtxoNativeTransferSimpleRequest;

}

/**
 * Parameters for utxo.sign.
 */
export interface UtxoSignParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.UtxoNativeTransferSignRequest;

}

/**
 * Parameters for utxo.broadcast.
 */
export interface UtxoBroadcastParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.UtxoNativeTransferBroadcastRequest;

}

/**
 * Parameters for wallets.listWallets.
 */
export interface WalletsListWalletsParams {
  /**
   * Gets or sets the query parameter 'Name'.
   */
  Name?: string;

  /**
   * Gets or sets the query parameter 'PartialName'.
   */
  PartialName?: string;

  /**
   * Gets or sets the query parameter 'Page'.
   */
  Page?: number;

  /**
   * Gets or sets the query parameter 'PageSize'.
   */
  PageSize?: number;

  /**
   * Gets or sets the query parameter 'OrderBy'.
   */
  OrderBy?: string;

}

/**
 * Parameters for wallets.deleteWallet.
 */
export interface WalletsDeleteWalletParams {
  /**
   * Gets or sets the query parameter 'ref'.
   */
  ref?: string;

}

/**
 * Parameters for wallets.listAddresses.
 */
export interface WalletsListAddressesParams {
  /**
   * Gets or sets the query parameter 'ref'.
   */
  ref?: string;

}

/**
 * Parameters for wallets.import.mnemonics.
 */
export interface WalletsImportMnemonicsParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.ImportWalletByMnemonicsRequest;

}

/**
 * Parameters for wallets.generate.randomeKey.
 */
export interface WalletsGenerateRandomeKeyParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.GenerateRandomKeyWalletRequest;

}

/**
 * Parameters for wallets.import.privateKey.
 */
export interface WalletsImportPrivateKeyParams {
  /**
   * Gets or sets the request body payload.
   */
  body?: Models.ImportWalletByPrivateKeyRequest;

}

/**
 * Parameters for wallets.getAddress.
 */
export interface WalletsGetAddressParams {
  /**
   * Gets or sets the query parameter 'WalletReference'.
   */
  WalletReference?: string;

  /**
   * Gets or sets the query parameter 'NetworkReference'.
   */
  NetworkReference?: string;

  /**
   * Gets or sets the query parameter 'StoreAddress'.
   */
  StoreAddress?: boolean;

}

/**
 * Parameters for wallets.export.
 */
export interface WalletsExportParams {
  /**
   * Gets or sets the query parameter 'ref'.
   */
  ref?: string;

}

function toHttpRequestConfig(path: string, method: string, params: Record<string, unknown> | undefined): HttpRequestConfig {
  if (!params) return { path, method };
  const { body, ...query } = params as { body?: unknown } & Record<string, unknown>;
  const hasBody = typeof body !== "undefined";
  return { path, method, query, body: hasBody ? body : undefined };
}

abstract class WaasApiGroupBase {
  protected readonly http: BaseHttpClient;
  protected constructor(http: BaseHttpClient) { this.http = http; }
}

/**
 * API group for /api/admin.
 */
export class AdminApiGroup extends WaasApiGroupBase {
  public readonly networks: AdminNetworksApiGroup;
  public readonly wallets: AdminWalletsApiGroup;

  public constructor(http: BaseHttpClient) {
    super(http);
    this.networks = new AdminNetworksApiGroup(http);
    this.wallets = new AdminWalletsApiGroup(http);
  }

}

/**
 * API group for /api/cardano.
 */
export class CardanoApiGroup extends WaasApiGroupBase {

  public constructor(http: BaseHttpClient) {
    super(http);
  }

  /**
   * Retrieves detailed information for a Cardano address.
   */
  public async accountInfo(
    params?: CardanoAccountInfoParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.CardanoAccountInfoResponse> {
    const request = toHttpRequestConfig("/api/cardano/account-info", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Models.CardanoAccountInfoResponse>(request, requestOptions);
  }

  /**
   * Estimates Cardano transaction fee.
   */
  public async estimateFee(
    params?: CardanoEstimateFeeParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.CardanoEstimateFeeResponse> {
    const request = toHttpRequestConfig("/api/cardano/estimate-fee", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.CardanoEstimateFeeResponse>(request, requestOptions);
  }

  /**
   * Retrieves native balance for a Cardano address.
   */
  public async nativeBalance(
    params?: CardanoNativeBalanceParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.CardanoGetNativeBalanceResponse> {
    const request = toHttpRequestConfig("/api/cardano/native-balance", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Models.CardanoGetNativeBalanceResponse>(request, requestOptions);
  }

  /**
   * Retrieves transaction status by hash.
   */
  public async transactionStatus(
    params?: CardanoTransactionStatusParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.CardanoTransactionStatusResponse> {
    const request = toHttpRequestConfig("/api/cardano/transaction-status", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Models.CardanoTransactionStatusResponse>(request, requestOptions);
  }

  /**
   * Broadcasts a signed Cardano transaction.
   */
  public async transfer(
    params?: CardanoTransferParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.CardanoTransactionResponse> {
    const request = toHttpRequestConfig("/api/cardano/transfer", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.CardanoTransactionResponse>(request, requestOptions);
  }

}

/**
 * API group for /api/evm.
 */
export class EvmApiGroup extends WaasApiGroupBase {
  public readonly burnable: EvmBurnableApiGroup;
  public readonly erc1155: EvmErc1155ApiGroup;
  public readonly erc20: EvmErc20ApiGroup;
  public readonly erc721: EvmErc721ApiGroup;
  public readonly pausable: EvmPausableApiGroup;

  public constructor(http: BaseHttpClient) {
    super(http);
    this.burnable = new EvmBurnableApiGroup(http);
    this.erc1155 = new EvmErc1155ApiGroup(http);
    this.erc20 = new EvmErc20ApiGroup(http);
    this.erc721 = new EvmErc721ApiGroup(http);
    this.pausable = new EvmPausableApiGroup(http);
  }

  /**
   * Retrieves the native balance (e.g., ETH, BNB, MATIC) of a specific wallet address.
   */
  public async balanceOf(
    params?: EvmBalanceOfParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.EvmGetNativeBalanceResponse> {
    const request = toHttpRequestConfig("/api/evm/balance-of", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.EvmGetNativeBalanceResponse>(request, requestOptions);
  }

  /**
   * Deploys a smart contract to the EVM-compatible network using the provided deployment parameters.
   */
  public async deploy(
    params?: EvmDeployParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.EvmDeployResponse> {
    const request = toHttpRequestConfig("/api/evm/deploy", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.EvmDeployResponse>(request, requestOptions);
  }

  /**
   * Transfers a specified amount of native currency from one address to another.
   */
  public async transfer(
    params?: EvmTransferParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.EvmTransactionResponse> {
    const request = toHttpRequestConfig("/api/evm/transfer", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.EvmTransactionResponse>(request, requestOptions);
  }

}

/**
 * API group for /api/near.
 */
export class NearApiGroup extends WaasApiGroupBase {

  public constructor(http: BaseHttpClient) {
    super(http);
  }

  /**
   * Lists access keys for a NEAR account.
   */
  public async accessKeys(
    params?: NearAccessKeysParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.NearAccessKeysResponse> {
    const request = toHttpRequestConfig("/api/near/access-keys", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Models.NearAccessKeysResponse>(request, requestOptions);
  }

  /**
   * Retrieves account details.
   */
  public async accountInfo(
    params?: NearAccountInfoParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.NearAccountInfoResponse> {
    const request = toHttpRequestConfig("/api/near/account-info", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Models.NearAccountInfoResponse>(request, requestOptions);
  }

  /**
   * Broadcasts a signed create-account transaction.
   */
  public async createAccount(
    params?: NearCreateAccountParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.NearTransactionResponse> {
    const request = toHttpRequestConfig("/api/near/create-account", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.NearTransactionResponse>(request, requestOptions);
  }

  /**
   * Broadcasts a signed delete-account transaction.
   */
  public async deleteAccount(
    params?: NearDeleteAccountParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.NearTransactionResponse> {
    const request = toHttpRequestConfig("/api/near/delete-account", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.NearTransactionResponse>(request, requestOptions);
  }

  /**
   * Estimates transaction fee by gas units.
   */
  public async estimateFee(
    params?: NearEstimateFeeParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.NearEstimateFeeResponse> {
    const request = toHttpRequestConfig("/api/near/estimate-fee", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.NearEstimateFeeResponse>(request, requestOptions);
  }

  /**
   * Retrieves account native balance.
   */
  public async nativeBalance(
    params?: NearNativeBalanceParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.NearGetNativeBalanceResponse> {
    const request = toHttpRequestConfig("/api/near/native-balance", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Models.NearGetNativeBalanceResponse>(request, requestOptions);
  }

  /**
   * Broadcasts a signed native transfer transaction.
   */
  public async nativeTransfer(
    params?: NearNativeTransferParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.NearTransactionResponse> {
    const request = toHttpRequestConfig("/api/near/native-transfer", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.NearTransactionResponse>(request, requestOptions);
  }

  /**
   * Retrieves transaction execution status.
   */
  public async transactionStatus(
    params?: NearTransactionStatusParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.NearTransactionStatusResponse> {
    const request = toHttpRequestConfig("/api/near/transaction-status", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Models.NearTransactionStatusResponse>(request, requestOptions);
  }

}

/**
 * API group for /api/networks.
 */
export class NetworksApiGroup extends WaasApiGroupBase {

  public constructor(http: BaseHttpClient) {
    super(http);
  }

  /**
   * Retrieves detailed information about a specific blockchain network by its unique identifier.
   */
  public async find(
    params?: NetworksFindParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.BlockchainNetworkForUsersDto> {
    const request = toHttpRequestConfig("/api/networks/find", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Models.BlockchainNetworkForUsersDto>(request, requestOptions);
  }

  /**
   * Retrieves a paginated list of blockchain networks based on search criteria.
   */
  public async listNetworks(
    params?: NetworksListNetworksParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.BlockchainNetworkListItemForUsersDtoPagedResult> {
    const request = toHttpRequestConfig("/api/networks", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Models.BlockchainNetworkListItemForUsersDtoPagedResult>(request, requestOptions);
  }

}

/**
 * API group for /api/polkadot.
 */
export class PolkadotApiGroup extends WaasApiGroupBase {

  public constructor(http: BaseHttpClient) {
    super(http);
  }

  /**
   * Retrieves detailed account information, including nonce and frozen balances.
   */
  public async accountInfo(
    params?: PolkadotAccountInfoParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.PolkadotAccountInfoResponse> {
    const request = toHttpRequestConfig("/api/polkadot/account-info", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.PolkadotAccountInfoResponse>(request, requestOptions);
  }

  /**
   * Retrieves the free native balance of a specific address.
   */
  public async balanceOf(
    params?: PolkadotBalanceOfParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.PolkadotGetNativeBalanceResponse> {
    const request = toHttpRequestConfig("/api/polkadot/balance-of", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.PolkadotGetNativeBalanceResponse>(request, requestOptions);
  }

  /**
   * Estimates fee for a signed extrinsic payload.
   */
  public async estimateFee(
    params?: PolkadotEstimateFeeParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.PolkadotEstimateFeeResponse> {
    const request = toHttpRequestConfig("/api/polkadot/estimate-fee", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.PolkadotEstimateFeeResponse>(request, requestOptions);
  }

  /**
   * Retrieves transaction status and inclusion location by hash.
   */
  public async transactionStatus(
    params?: PolkadotTransactionStatusParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.PolkadotTransactionStatusResponse> {
    const request = toHttpRequestConfig("/api/polkadot/transaction-status", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.PolkadotTransactionStatusResponse>(request, requestOptions);
  }

  /**
   * Broadcasts a signed transfer extrinsic to the network.
   */
  public async transfer(
    params?: PolkadotTransferParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.PolkadotTransactionResponse> {
    const request = toHttpRequestConfig("/api/polkadot/transfer", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.PolkadotTransactionResponse>(request, requestOptions);
  }

}

/**
 * API group for /api/ripple.
 */
export class RippleApiGroup extends WaasApiGroupBase {

  public constructor(http: BaseHttpClient) {
    super(http);
  }

  /**
   * Retrieves detailed account information for a specific address.
   */
  public async accountInfo(
    params?: RippleAccountInfoParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.RippleAccountInfoResponse> {
    const request = toHttpRequestConfig("/api/ripple/account-info", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.RippleAccountInfoResponse>(request, requestOptions);
  }

  /**
   * Retrieves the native XRP balance of a specific address.
   */
  public async balanceOf(
    params?: RippleBalanceOfParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.RippleGetNativeBalanceResponse> {
    const request = toHttpRequestConfig("/api/ripple/balance-of", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.RippleGetNativeBalanceResponse>(request, requestOptions);
  }

  /**
   * Retrieves current fee recommendations from the Ripple network.
   */
  public async estimateFee(
    params?: RippleEstimateFeeParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.RippleEstimateFeeResponse> {
    const request = toHttpRequestConfig("/api/ripple/estimate-fee", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.RippleEstimateFeeResponse>(request, requestOptions);
  }

  /**
   * Retrieves transaction status by hash.
   */
  public async transactionStatus(
    params?: RippleTransactionStatusParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.RippleTransactionStatusResponse> {
    const request = toHttpRequestConfig("/api/ripple/transaction-status", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.RippleTransactionStatusResponse>(request, requestOptions);
  }

  /**
   * Broadcasts a signed Ripple transaction.
   */
  public async transfer(
    params?: RippleTransferParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.RippleTransactionResponse> {
    const request = toHttpRequestConfig("/api/ripple/transfer", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.RippleTransactionResponse>(request, requestOptions);
  }

}

/**
 * API group for /api/solana.
 */
export class SolanaApiGroup extends WaasApiGroupBase {

  public constructor(http: BaseHttpClient) {
    super(http);
  }

  /**
   * Retrieves account details.
   */
  public async accountInfo(
    params?: SolanaAccountInfoParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.SolanaAccountInfoResponse> {
    const request = toHttpRequestConfig("/api/solana/account-info", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Models.SolanaAccountInfoResponse>(request, requestOptions);
  }

  /**
   * Estimates transaction fee for a signed Solana message.
   */
  public async estimateFee(
    params?: SolanaEstimateFeeParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.SolanaEstimateFeeResponse> {
    const request = toHttpRequestConfig("/api/solana/estimate-fee", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.SolanaEstimateFeeResponse>(request, requestOptions);
  }

  /**
   * Retrieves account native balance.
   */
  public async nativeBalance(
    params?: SolanaNativeBalanceParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.SolanaGetNativeBalanceResponse> {
    const request = toHttpRequestConfig("/api/solana/native-balance", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Models.SolanaGetNativeBalanceResponse>(request, requestOptions);
  }

  /**
   * Broadcasts a signed native transfer transaction.
   */
  public async nativeTransfer(
    params?: SolanaNativeTransferParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.SolanaTransactionResponse> {
    const request = toHttpRequestConfig("/api/solana/native-transfer", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.SolanaTransactionResponse>(request, requestOptions);
  }

  /**
   * Retrieves transaction status by signature.
   */
  public async transactionStatus(
    params?: SolanaTransactionStatusParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.SolanaTransactionStatusResponse> {
    const request = toHttpRequestConfig("/api/solana/transaction-status", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Models.SolanaTransactionStatusResponse>(request, requestOptions);
  }

}

/**
 * API group for /api/stellar.
 */
export class StellarApiGroup extends WaasApiGroupBase {

  public constructor(http: BaseHttpClient) {
    super(http);
  }

  /**
   * Retrieves account details.
   */
  public async accountInfo(
    params?: StellarAccountInfoParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.StellarAccountInfoResponse> {
    const request = toHttpRequestConfig("/api/stellar/account-info", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Models.StellarAccountInfoResponse>(request, requestOptions);
  }

  /**
   * Estimates network fee statistics.
   */
  public async estimateFee(
    params?: StellarEstimateFeeParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.StellarEstimateFeeResponse> {
    const request = toHttpRequestConfig("/api/stellar/estimate-fee", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Models.StellarEstimateFeeResponse>(request, requestOptions);
  }

  /**
   * Retrieves account native balance.
   */
  public async nativeBalance(
    params?: StellarNativeBalanceParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.StellarGetNativeBalanceResponse> {
    const request = toHttpRequestConfig("/api/stellar/native-balance", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Models.StellarGetNativeBalanceResponse>(request, requestOptions);
  }

  /**
   * Broadcasts a signed native transfer transaction.
   */
  public async nativeTransfer(
    params?: StellarNativeTransferParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.StellarTransactionResponse> {
    const request = toHttpRequestConfig("/api/stellar/native-transfer", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.StellarTransactionResponse>(request, requestOptions);
  }

  /**
   * Retrieves transaction status by hash.
   */
  public async transactionStatus(
    params?: StellarTransactionStatusParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.StellarTransactionStatusResponse> {
    const request = toHttpRequestConfig("/api/stellar/transaction-status", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Models.StellarTransactionStatusResponse>(request, requestOptions);
  }

}

/**
 * API group for /api/sui.
 */
export class SuiApiGroup extends WaasApiGroupBase {

  public constructor(http: BaseHttpClient) {
    super(http);
  }

  /**
   * Retrieves account details.
   */
  public async accountInfo(
    params?: SuiAccountInfoParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.SuiAccountInfoResponse> {
    const request = toHttpRequestConfig("/api/sui/account-info", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Models.SuiAccountInfoResponse>(request, requestOptions);
  }

  /**
   * Retrieves current Sui reference gas price.
   */
  public async estimateFee(
    params?: SuiEstimateFeeParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.SuiEstimateFeeResponse> {
    const request = toHttpRequestConfig("/api/sui/estimate-fee", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.SuiEstimateFeeResponse>(request, requestOptions);
  }

  /**
   * Retrieves account native balance.
   */
  public async nativeBalance(
    params?: SuiNativeBalanceParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.SuiGetNativeBalanceResponse> {
    const request = toHttpRequestConfig("/api/sui/native-balance", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Models.SuiGetNativeBalanceResponse>(request, requestOptions);
  }

  /**
   * Broadcasts a signed native transfer transaction.
   */
  public async nativeTransfer(
    params?: SuiNativeTransferParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.SuiTransactionResponse> {
    const request = toHttpRequestConfig("/api/sui/native-transfer", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.SuiTransactionResponse>(request, requestOptions);
  }

  /**
   * Retrieves transaction status by digest.
   */
  public async transactionStatus(
    params?: SuiTransactionStatusParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.SuiTransactionStatusResponse> {
    const request = toHttpRequestConfig("/api/sui/transaction-status", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Models.SuiTransactionStatusResponse>(request, requestOptions);
  }

}

/**
 * API group for /api/ton.
 */
export class TonApiGroup extends WaasApiGroupBase {

  public constructor(http: BaseHttpClient) {
    super(http);
  }

  /**
   * Retrieves account details.
   */
  public async accountInfo(
    params?: TonAccountInfoParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.TonAccountInfoResponse> {
    const request = toHttpRequestConfig("/api/ton/account-info", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Models.TonAccountInfoResponse>(request, requestOptions);
  }

  /**
   * Estimates transaction fee for a signed body payload.
   */
  public async estimateFee(
    params?: TonEstimateFeeParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.TonEstimateFeeResponse> {
    const request = toHttpRequestConfig("/api/ton/estimate-fee", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.TonEstimateFeeResponse>(request, requestOptions);
  }

  /**
   * Retrieves account native balance.
   */
  public async nativeBalance(
    params?: TonNativeBalanceParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.TonGetNativeBalanceResponse> {
    const request = toHttpRequestConfig("/api/ton/native-balance", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Models.TonGetNativeBalanceResponse>(request, requestOptions);
  }

  /**
   * Broadcasts a signed native transfer transaction.
   */
  public async nativeTransfer(
    params?: TonNativeTransferParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.TonTransactionResponse> {
    const request = toHttpRequestConfig("/api/ton/native-transfer", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.TonTransactionResponse>(request, requestOptions);
  }

  /**
   * Retrieves transaction status by account scope and hash.
   */
  public async transactionStatus(
    params?: TonTransactionStatusParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.TonTransactionStatusResponse> {
    const request = toHttpRequestConfig("/api/ton/transaction-status", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Models.TonTransactionStatusResponse>(request, requestOptions);
  }

}

/**
 * API group for /api/tron.
 */
export class TronApiGroup extends WaasApiGroupBase {

  public constructor(http: BaseHttpClient) {
    super(http);
  }

  /**
   * Retrieves account details.
   */
  public async accountInfo(
    params?: TronAccountInfoParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.TronAccountInfoResponse> {
    const request = toHttpRequestConfig("/api/tron/account-info", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Models.TronAccountInfoResponse>(request, requestOptions);
  }

  /**
   * Retrieves current fee parameters from the TRON network.
   */
  public async estimateFee(
    params?: TronEstimateFeeParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.TronEstimateFeeResponse> {
    const request = toHttpRequestConfig("/api/tron/estimate-fee", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.TronEstimateFeeResponse>(request, requestOptions);
  }

  /**
   * Retrieves account native balance.
   */
  public async nativeBalance(
    params?: TronNativeBalanceParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.TronGetNativeBalanceResponse> {
    const request = toHttpRequestConfig("/api/tron/native-balance", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Models.TronGetNativeBalanceResponse>(request, requestOptions);
  }

  /**
   * Broadcasts a signed native transfer transaction.
   */
  public async nativeTransfer(
    params?: TronNativeTransferParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.TronTransactionResponse> {
    const request = toHttpRequestConfig("/api/tron/native-transfer", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.TronTransactionResponse>(request, requestOptions);
  }

  /**
   * Retrieves transaction status by hash.
   */
  public async transactionStatus(
    params?: TronTransactionStatusParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.TronTransactionStatusResponse> {
    const request = toHttpRequestConfig("/api/tron/transaction-status", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Models.TronTransactionStatusResponse>(request, requestOptions);
  }

}

/**
 * API group for /api/utxo.
 */
export class UtxoApiGroup extends WaasApiGroupBase {

  public constructor(http: BaseHttpClient) {
    super(http);
  }

  /**
   * Retrieves the native balance of a specific address.
   */
  public async balanceOf(
    params?: UtxoBalanceOfParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.UtxoGetNativeBalanceResponse> {
    const request = toHttpRequestConfig("/api/utxo/balance-of", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.UtxoGetNativeBalanceResponse>(request, requestOptions);
  }

  /**
   * Broadcasts a fully signed UTXO transaction.
   */
  public async broadcast(
    params?: UtxoBroadcastParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.UtxoTransactionResponse> {
    const request = toHttpRequestConfig("/api/utxo/broadcast", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.UtxoTransactionResponse>(request, requestOptions);
  }

  /**
   * Estimates a recommended fee rate for a UTXO transaction.
Fee estimation in transfers uses the P2WPKH size formula.
   */
  public async estimateFee(
    params?: UtxoEstimateFeeParams,
    requestOptions?: WaasRequestOptions
  ): Promise<number> {
    const request = toHttpRequestConfig("/api/utxo/estimate-fee", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<number>(request, requestOptions);
  }

  /**
   * Lists unspent transaction outputs for a wallet or address.
   */
  public async listUnspent(
    params?: UtxoListUnspentParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.UtxoListUnspentResponse> {
    const request = toHttpRequestConfig("/api/utxo/list-unspent", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.UtxoListUnspentResponse>(request, requestOptions);
  }

  /**
   * Signs a raw UTXO transaction.
   */
  public async sign(
    params?: UtxoSignParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.UtxoNativeTransferSignResponse> {
    const request = toHttpRequestConfig("/api/utxo/sign", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.UtxoNativeTransferSignResponse>(request, requestOptions);
  }

  /**
   * Executes a simple native transfer with automatic input selection.
Fee estimation uses the P2WPKH size formula.
   */
  public async transfer(
    params?: UtxoTransferParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.UtxoTransactionResponse> {
    const request = toHttpRequestConfig("/api/utxo/transfer", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.UtxoTransactionResponse>(request, requestOptions);
  }

}

/**
 * API group for /api/wallets.
 */
export class WalletsApiGroup extends WaasApiGroupBase {
  public readonly generate: WalletsGenerateApiGroup;
  public readonly import: WalletsImportApiGroup;

  public constructor(http: BaseHttpClient) {
    super(http);
    this.generate = new WalletsGenerateApiGroup(http);
    this.import = new WalletsImportApiGroup(http);
  }

  /**
   * Deletes a specific wallet identified by its reference.
   */
  public async deleteWallet(
    params?: WalletsDeleteWalletParams,
    requestOptions?: WaasRequestOptions
  ): Promise<void> {
    const request = toHttpRequestConfig("/api/wallets", "DELETE", params as Record<string, unknown> | undefined);
    await this.http.request<void>(request, requestOptions);
    return;
  }

  /**
   * Exports the sensitive data (e.g., private key or mnemonic) of a specific wallet.
   */
  public async export(
    params?: WalletsExportParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.ExportedWalletDto> {
    const request = toHttpRequestConfig("/api/wallets/export", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Models.ExportedWalletDto>(request, requestOptions);
  }

  /**
   * Retrieves an existing address for a specific network or generates a new one if it doesn't exist.
   */
  public async getAddress(
    params?: WalletsGetAddressParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.WalletAddressDto> {
    const request = toHttpRequestConfig("/api/wallets/get-address", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Models.WalletAddressDto>(request, requestOptions);
  }

  /**
   * Retrieves all generated addresses associated with a specific wallet across different networks.
   */
  public async listAddresses(
    params?: WalletsListAddressesParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Array<Models.WalletAddressDto>> {
    const request = toHttpRequestConfig("/api/wallets/addresses", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Array<Models.WalletAddressDto>>(request, requestOptions);
  }

  /**
   * Retrieves a paginated list of wallets associated with the current owner.
   */
  public async listWallets(
    params?: WalletsListWalletsParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.WalletListItemDtoPagedResult> {
    const request = toHttpRequestConfig("/api/wallets", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Models.WalletListItemDtoPagedResult>(request, requestOptions);
  }

}

/**
 * API group for /api/admin/networks.
 */
export class AdminNetworksApiGroup extends WaasApiGroupBase {

  public constructor(http: BaseHttpClient) {
    super(http);
  }

  /**
   * Adds a new blockchain network to the system.
   */
  public async addNetwork(
    params?: AdminNetworksAddNetworkParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.BlockchainNetworkForAdminDto> {
    const request = toHttpRequestConfig("/api/admin/networks", "PUT", params as Record<string, unknown> | undefined);
    return this.http.request<Models.BlockchainNetworkForAdminDto>(request, requestOptions);
  }

  /**
   * Deletes a specific blockchain network by its unique identifier.
   */
  public async deleteNetwork(
    params?: AdminNetworksDeleteNetworkParams,
    requestOptions?: WaasRequestOptions
  ): Promise<void> {
    const request = toHttpRequestConfig("/api/admin/networks", "DELETE", params as Record<string, unknown> | undefined);
    await this.http.request<void>(request, requestOptions);
    return;
  }

  /**
   * Retrieves detailed information about a specific blockchain network by its name.
   */
  public async find(
    params?: AdminNetworksFindParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.BlockchainNetworkForAdminDto> {
    const request = toHttpRequestConfig("/api/admin/networks/find", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Models.BlockchainNetworkForAdminDto>(request, requestOptions);
  }

  /**
   * Retrieves a paginated list of all blockchain networks accessible to administrators.
   */
  public async listNetworks(
    params?: AdminNetworksListNetworksParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.BlockchainNetworkListItemForAdminDtoPagedResult> {
    const request = toHttpRequestConfig("/api/admin/networks", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Models.BlockchainNetworkListItemForAdminDtoPagedResult>(request, requestOptions);
  }

  /**
   * Updates an existing blockchain network.
   */
  public async updateNetwork(
    params?: AdminNetworksUpdateNetworkParams,
    requestOptions?: WaasRequestOptions
  ): Promise<void> {
    const request = toHttpRequestConfig("/api/admin/networks", "PATCH", params as Record<string, unknown> | undefined);
    await this.http.request<void>(request, requestOptions);
    return;
  }

}

/**
 * API group for /api/admin/wallets.
 */
export class AdminWalletsApiGroup extends WaasApiGroupBase {

  public constructor(http: BaseHttpClient) {
    super(http);
  }

  /**
   * Deletes a specific wallet by its unique identifier.
   */
  public async deleteWallet(
    params?: AdminWalletsDeleteWalletParams,
    requestOptions?: WaasRequestOptions
  ): Promise<void> {
    const request = toHttpRequestConfig("/api/admin/wallets", "DELETE", params as Record<string, unknown> | undefined);
    await this.http.request<void>(request, requestOptions);
    return;
  }

  /**
   * Retrieves a paginated list of all wallets accessible to administrators.
   */
  public async listWallets(
    params?: AdminWalletsListWalletsParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.WalletListItemDtoPagedResult> {
    const request = toHttpRequestConfig("/api/admin/wallets", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Models.WalletListItemDtoPagedResult>(request, requestOptions);
  }

}

/**
 * API group for /api/evm/burnable.
 */
export class EvmBurnableApiGroup extends WaasApiGroupBase {

  public constructor(http: BaseHttpClient) {
    super(http);
  }

  /**
   * Burns a specified amount of tokens from the sender's balance.
   */
  public async burn(
    params?: EvmBurnableBurnParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.EvmTransactionResponse> {
    const request = toHttpRequestConfig("/api/evm/burnable/burn", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.EvmTransactionResponse>(request, requestOptions);
  }

}

/**
 * API group for /api/evm/erc1155.
 */
export class EvmErc1155ApiGroup extends WaasApiGroupBase {

  public constructor(http: BaseHttpClient) {
    super(http);
  }

  /**
   * Retrieves the balance of a specific token ID for a given address.
   */
  public async balanceOf(
    params?: EvmErc1155BalanceOfParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.Erc1155BalanceOfResponse> {
    const request = toHttpRequestConfig("/api/evm/erc1155/balance-of", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Models.Erc1155BalanceOfResponse>(request, requestOptions);
  }

  /**
   * Retrieves the balances of multiple token IDs for multiple accounts in a single call.
   */
  public async balanceOfBatch(
    params?: EvmErc1155BalanceOfBatchParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.Erc1155BalanceOfBatchResponse> {
    const request = toHttpRequestConfig("/api/evm/erc1155/balance-of-batch", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Models.Erc1155BalanceOfBatchResponse>(request, requestOptions);
  }

  /**
   * Transfers multiple amounts of different token IDs from one address to another in a single transaction.
   */
  public async batchSafeTransferFrom(
    params?: EvmErc1155BatchSafeTransferFromParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.EvmTransactionResponse> {
    const request = toHttpRequestConfig("/api/evm/erc1155/batch-safe-transfer-from", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.EvmTransactionResponse>(request, requestOptions);
  }

  /**
   * Burns a specified amount of a specific token ID from the sender's balance.
   */
  public async burn(
    params?: EvmErc1155BurnParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.EvmTransactionResponse> {
    const request = toHttpRequestConfig("/api/evm/erc1155/burn", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.EvmTransactionResponse>(request, requestOptions);
  }

  /**
   * Mints a specified amount of a specific token ID to a recipient address.
   */
  public async mint(
    params?: EvmErc1155MintParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.EvmTransactionResponse> {
    const request = toHttpRequestConfig("/api/evm/erc1155/mint", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.EvmTransactionResponse>(request, requestOptions);
  }

  /**
   * Mints multiple amounts of different token IDs to a recipient address in a single transaction.
   */
  public async mintBatch(
    params?: EvmErc1155MintBatchParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.EvmTransactionResponse> {
    const request = toHttpRequestConfig("/api/evm/erc1155/mint-batch", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.EvmTransactionResponse>(request, requestOptions);
  }

  /**
   * Pauses all token transfers, approvals, and minting operations for the contract.
   */
  public async pause(
    params?: EvmErc1155PauseParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.EvmTransactionResponse> {
    const request = toHttpRequestConfig("/api/evm/erc1155/pause", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.EvmTransactionResponse>(request, requestOptions);
  }

  /**
   * Transfers a specified amount of a token ID from one address to another.
   */
  public async safeTransferFrom(
    params?: EvmErc1155SafeTransferFromParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.EvmTransactionResponse> {
    const request = toHttpRequestConfig("/api/evm/erc1155/safe-transfer-from", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.EvmTransactionResponse>(request, requestOptions);
  }

  /**
   * Unpauses the contract, resuming token transfers, approvals, and minting operations.
   */
  public async unpause(
    params?: EvmErc1155UnpauseParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.EvmTransactionResponse> {
    const request = toHttpRequestConfig("/api/evm/erc1155/unpause", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.EvmTransactionResponse>(request, requestOptions);
  }

}

/**
 * API group for /api/evm/erc20.
 */
export class EvmErc20ApiGroup extends WaasApiGroupBase {

  public constructor(http: BaseHttpClient) {
    super(http);
  }

  /**
   * Checks the amount of tokens that an owner is allowed to spend on behalf of a spender.
   */
  public async allowance(
    params?: EvmErc20AllowanceParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.Erc20AllowanceResponse> {
    const request = toHttpRequestConfig("/api/evm/erc20/allowance", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Models.Erc20AllowanceResponse>(request, requestOptions);
  }

  /**
   * Approves the spender to spend a specified amount of tokens on behalf of the owner.
   */
  public async approve(
    params?: EvmErc20ApproveParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.EvmTransactionResponse> {
    const request = toHttpRequestConfig("/api/evm/erc20/approve", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.EvmTransactionResponse>(request, requestOptions);
  }

  /**
   * Retrieves the balance of a specific address for a given ERC20 token.
   */
  public async balanceOf(
    params?: EvmErc20BalanceOfParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.EvmGetNativeBalanceResponse> {
    const request = toHttpRequestConfig("/api/evm/erc20/balance-of", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Models.EvmGetNativeBalanceResponse>(request, requestOptions);
  }

  /**
   * Burns a specified amount of tokens from the sender's balance.
   */
  public async burn(
    params?: EvmErc20BurnParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.EvmTransactionResponse> {
    const request = toHttpRequestConfig("/api/evm/erc20/burn", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.EvmTransactionResponse>(request, requestOptions);
  }

  /**
   * Mints a specified amount of new tokens to a recipient address.
   */
  public async mint(
    params?: EvmErc20MintParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.EvmTransactionResponse> {
    const request = toHttpRequestConfig("/api/evm/erc20/mint", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.EvmTransactionResponse>(request, requestOptions);
  }

  /**
   * Pauses all token transfers, approvals, and minting operations for the contract.
   */
  public async pause(
    params?: EvmErc20PauseParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.EvmTransactionResponse> {
    const request = toHttpRequestConfig("/api/evm/erc20/pause", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.EvmTransactionResponse>(request, requestOptions);
  }

  /**
   * Retrieves the total supply of the ERC20 token.
   */
  public async totalSupply(
    params?: EvmErc20TotalSupplyParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.Erc20TotalSupplyResponse> {
    const request = toHttpRequestConfig("/api/evm/erc20/total-supply", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Models.Erc20TotalSupplyResponse>(request, requestOptions);
  }

  /**
   * Transfers a specified amount of tokens from the sender's address to a recipient.
   */
  public async transfer(
    params?: EvmErc20TransferParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.EvmTransactionResponse> {
    const request = toHttpRequestConfig("/api/evm/erc20/transfer", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.EvmTransactionResponse>(request, requestOptions);
  }

  /**
   * Transfers tokens from one address to another using an allowance mechanism.
   */
  public async transferFrom(
    params?: EvmErc20TransferFromParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.EvmTransactionResponse> {
    const request = toHttpRequestConfig("/api/evm/erc20/transfer-from", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.EvmTransactionResponse>(request, requestOptions);
  }

  /**
   * Unpauses the contract, resuming token transfers, approvals, and minting operations.
   */
  public async unpause(
    params?: EvmErc20UnpauseParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.EvmTransactionResponse> {
    const request = toHttpRequestConfig("/api/evm/erc20/unpause", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.EvmTransactionResponse>(request, requestOptions);
  }

}

/**
 * API group for /api/evm/erc721.
 */
export class EvmErc721ApiGroup extends WaasApiGroupBase {

  public constructor(http: BaseHttpClient) {
    super(http);
  }

  /**
   * Retrieves the balance (number of NFTs owned) of a specific address.
   */
  public async balanceOf(
    params?: EvmErc721BalanceOfParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.Erc721BalanceOfResponse> {
    const request = toHttpRequestConfig("/api/evm/erc721/balance-of", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Models.Erc721BalanceOfResponse>(request, requestOptions);
  }

  /**
   * Burns a specific NFT token ID from the sender's balance.
   */
  public async burn(
    params?: EvmErc721BurnParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.EvmTransactionResponse> {
    const request = toHttpRequestConfig("/api/evm/erc721/burn", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.EvmTransactionResponse>(request, requestOptions);
  }

  /**
   * Retrieves the approved address for a specific NFT token ID.
   */
  public async getApproved(
    params?: EvmErc721GetApprovedParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.EvmTransactionResponse> {
    const request = toHttpRequestConfig("/api/evm/erc721/get-approved", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Models.EvmTransactionResponse>(request, requestOptions);
  }

  /**
   * Retrieves the owner address of a specific NFT token ID.
   */
  public async ownerOf(
    params?: EvmErc721OwnerOfParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.Erc721OwnerOfResponse> {
    const request = toHttpRequestConfig("/api/evm/erc721/owner-of", "GET", params as Record<string, unknown> | undefined);
    return this.http.request<Models.Erc721OwnerOfResponse>(request, requestOptions);
  }

  /**
   * Pauses all token transfers, approvals, and minting operations for the contract.
   */
  public async pause(
    params?: EvmErc721PauseParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.EvmTransactionResponse> {
    const request = toHttpRequestConfig("/api/evm/erc721/pause", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.EvmTransactionResponse>(request, requestOptions);
  }

  /**
   * Mints a new NFT and assigns it to a recipient address.
   */
  public async safeMint(
    params?: EvmErc721SafeMintParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.EvmTransactionResponse> {
    const request = toHttpRequestConfig("/api/evm/erc721/safe-mint", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.EvmTransactionResponse>(request, requestOptions);
  }

  /**
   * Safe transfers the ownership of an NFT, ensuring the recipient can handle the token.
   */
  public async safeTransferFrom(
    params?: EvmErc721SafeTransferFromParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.EvmTransactionResponse> {
    const request = toHttpRequestConfig("/api/evm/erc721/safe-transfer-from", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.EvmTransactionResponse>(request, requestOptions);
  }

  /**
   * Transfers the ownership of an NFT from one address to another.
   */
  public async transferFrom(
    params?: EvmErc721TransferFromParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.EvmTransactionResponse> {
    const request = toHttpRequestConfig("/api/evm/erc721/transfer-from", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.EvmTransactionResponse>(request, requestOptions);
  }

  /**
   * Unpauses the contract, resuming token transfers, approvals, and minting operations.
   */
  public async unpause(
    params?: EvmErc721UnpauseParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.EvmTransactionResponse> {
    const request = toHttpRequestConfig("/api/evm/erc721/unpause", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.EvmTransactionResponse>(request, requestOptions);
  }

}

/**
 * API group for /api/evm/pausable.
 */
export class EvmPausableApiGroup extends WaasApiGroupBase {

  public constructor(http: BaseHttpClient) {
    super(http);
  }

  /**
   * Pauses the contract, preventing specific operations such as transfers, minting, or burning.
   */
  public async pause(
    params?: EvmPausablePauseParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.EvmTransactionResponse> {
    const request = toHttpRequestConfig("/api/evm/pausable/pause", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.EvmTransactionResponse>(request, requestOptions);
  }

  /**
   * Unpauses the contract, resuming operations that were previously suspended.
   */
  public async unpause(
    params?: EvmPausableUnpauseParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.EvmTransactionResponse> {
    const request = toHttpRequestConfig("/api/evm/pausable/unpause", "POST", params as Record<string, unknown> | undefined);
    return this.http.request<Models.EvmTransactionResponse>(request, requestOptions);
  }

}

/**
 * API group for /api/wallets/generate.
 */
export class WalletsGenerateApiGroup extends WaasApiGroupBase {

  public constructor(http: BaseHttpClient) {
    super(http);
  }

  /**
   * Generates a new wallet with a random private key.
   */
  public async randomeKey(
    params?: WalletsGenerateRandomeKeyParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.WalletDto> {
    const request = toHttpRequestConfig("/api/wallets/generate/randome-key", "PUT", params as Record<string, unknown> | undefined);
    return this.http.request<Models.WalletDto>(request, requestOptions);
  }

}

/**
 * API group for /api/wallets/import.
 */
export class WalletsImportApiGroup extends WaasApiGroupBase {

  public constructor(http: BaseHttpClient) {
    super(http);
  }

  /**
   * Imports a new wallet using a mnemonic phrase.
   */
  public async mnemonics(
    params?: WalletsImportMnemonicsParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.WalletDto> {
    const request = toHttpRequestConfig("/api/wallets/import/mnemonics", "PUT", params as Record<string, unknown> | undefined);
    return this.http.request<Models.WalletDto>(request, requestOptions);
  }

  /**
   * Imports a new wallet using a raw private key.
   */
  public async privateKey(
    params?: WalletsImportPrivateKeyParams,
    requestOptions?: WaasRequestOptions
  ): Promise<Models.WalletDto> {
    const request = toHttpRequestConfig("/api/wallets/import/private-key", "PUT", params as Record<string, unknown> | undefined);
    return this.http.request<Models.WalletDto>(request, requestOptions);
  }

}

/**
 * Root WAAS client.
 *
 * Exposes grouped API accessors that map to /api/... paths.
 */
export class WaasClient {
  private readonly http: BaseHttpClient;
  public readonly admin: AdminApiGroup;
  public readonly cardano: CardanoApiGroup;
  public readonly evm: EvmApiGroup;
  public readonly near: NearApiGroup;
  public readonly networks: NetworksApiGroup;
  public readonly polkadot: PolkadotApiGroup;
  public readonly ripple: RippleApiGroup;
  public readonly solana: SolanaApiGroup;
  public readonly stellar: StellarApiGroup;
  public readonly sui: SuiApiGroup;
  public readonly ton: TonApiGroup;
  public readonly tron: TronApiGroup;
  public readonly utxo: UtxoApiGroup;
  public readonly wallets: WalletsApiGroup;

  public constructor(options: WaasClientOptions) {
    this.http = new BaseHttpClient(options);
    this.admin = new AdminApiGroup(this.http);
    this.cardano = new CardanoApiGroup(this.http);
    this.evm = new EvmApiGroup(this.http);
    this.near = new NearApiGroup(this.http);
    this.networks = new NetworksApiGroup(this.http);
    this.polkadot = new PolkadotApiGroup(this.http);
    this.ripple = new RippleApiGroup(this.http);
    this.solana = new SolanaApiGroup(this.http);
    this.stellar = new StellarApiGroup(this.http);
    this.sui = new SuiApiGroup(this.http);
    this.ton = new TonApiGroup(this.http);
    this.tron = new TronApiGroup(this.http);
    this.utxo = new UtxoApiGroup(this.http);
    this.wallets = new WalletsApiGroup(this.http);
  }
}
