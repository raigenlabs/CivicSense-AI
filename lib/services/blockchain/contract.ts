/**
 * CivicSense AI - Polygon Smart Contract Architecture & Interface
 * Target Network: Polygon POS Amoy / Mainnet
 * Contract Address: 0x71C7656EC7ab88b098defB751B7401B5f6d8976F
 */

export const POLYGON_NETWORK_CONFIG = {
  chainId: 80002,
  chainName: 'Polygon Amoy Testnet',
  rpcUrl: 'https://rpc-amoy.polygon.technology/',
  blockExplorerUrl: 'https://amoy.polygonscan.com',
  contractAddress: '0x71C7656EC7ab88b098defB751B7401B5f6d8976F'
};

export const POLICY_REGISTRY_SOL_SOURCE = `
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title PolicyRegistry
 * @dev Immutable Policy Hash Ledger on Polygon for CivicSense AI
 * Stores SHA-256 document hashes, policy versions, department metadata, and transaction timestamps.
 */
contract PolicyRegistry {
    address public owner;

    struct PolicyVersion {
        string policyId;
        uint256 version;
        string sha256Hash;
        uint256 timestamp;
        string department;
        bool isLatest;
        bytes32 txHash;
    }

    // Mapping: SHA-256 Hash => PolicyVersion
    mapping(string => PolicyVersion) private hashToPolicyVersion;

    // Mapping: policyId => array of PolicyVersion
    mapping(string => PolicyVersion[]) private policyHistory;

    // Mapping: policyId => latest version number
    mapping(string => uint256) public latestVersions;

    event PolicyRegistered(
        string indexed policyId,
        uint256 indexed version,
        string sha256Hash,
        string department,
        uint256 timestamp
    );

    modifier onlyOwner() {
        require(msg.sender == owner, "Only government admin can register policies");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    /**
     * @notice Registers a new policy version with its SHA-256 hash on Polygon
     */
    function registerPolicyVersion(
        string calldata policyId,
        uint256 version,
        string calldata sha256Hash,
        string calldata department
    ) external onlyOwner {
        require(bytes(sha256Hash).length == 64, "Invalid SHA-256 hash length");

        // Mark previous version as not latest
        uint256 currentLatest = latestVersions[policyId];
        if (currentLatest > 0 && policyHistory[policyId].length > 0) {
            policyHistory[policyId][policyHistory[policyId].length - 1].isLatest = false;
        }

        bytes32 mockTxHash = keccak256(abi.encodePacked(policyId, version, sha256Hash, block.timestamp));

        PolicyVersion memory newVersion = PolicyVersion({
            policyId: policyId,
            version: version,
            sha256Hash: sha256Hash,
            timestamp: block.timestamp,
            department: department,
            isLatest: true,
            txHash: mockTxHash
        });

        hashToPolicyVersion[sha256Hash] = newVersion;
        policyHistory[policyId].push(newVersion);
        latestVersions[policyId] = version;

        emit PolicyRegistered(policyId, version, sha256Hash, department, block.timestamp);
    }

    /**
     * @notice Verifies if a given document SHA-256 hash exists on the Polygon ledger
     */
    function verifyHash(string calldata sha256Hash)
        external
        view
        returns (
            bool exists,
            string memory policyId,
            uint256 version,
            uint256 timestamp,
            string memory department,
            bool isLatest,
            bytes32 txHash
        )
    {
        PolicyVersion memory pv = hashToPolicyVersion[sha256Hash];
        if (pv.version == 0) {
            return (false, "", 0, 0, "", false, bytes32(0));
        }
        return (true, pv.policyId, pv.version, pv.timestamp, pv.department, pv.isLatest, pv.txHash);
    }

    /**
     * @notice Retrieves latest version number for a policy ID
     */
    function getLatestVersion(string calldata policyId) external view returns (uint256) {
        return latestVersions[policyId];
    }

    /**
     * @notice Returns full version history for a policy
     */
    function getPolicyHistory(string calldata policyId) external view returns (PolicyVersion[] memory) {
        return policyHistory[policyId];
    }
}
`;
