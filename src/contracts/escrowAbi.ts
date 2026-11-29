import { parseAbi } from 'viem';

export const escrowAbi = parseAbi([
  'struct Escrow { uint256 id; address sender; address recipient; uint256 amount; string description; uint8 status; uint256 createdAt; }',
  'constructor()',
  'function USDC() view returns (address)',
  'function createEscrow(address recipient, uint256 amount, string description) returns (uint256)',
  'function releaseEscrow(uint256 escrowId)',
  'function refundEscrow(uint256 escrowId)',
  'function getEscrow(uint256 escrowId) view returns (Escrow)',
  'function getEscrowsBySender(address sender) view returns (uint256[])',
  'function escrowCount() view returns (uint256)',
  'event EscrowCreated(uint256 indexed escrowId, address indexed sender, address indexed recipient, uint256 amount, string description)',
  'event EscrowReleased(uint256 indexed escrowId, address indexed sender, address indexed recipient, uint256 amount)',
  'event EscrowRefunded(uint256 indexed escrowId, address indexed sender, uint256 amount)',
  'error ZeroAddressRecipient()',
  'error AmountMustBeGreaterThanZero()',
  'error InvalidEscrowId(uint256 escrowId)',
  'error NotEscrowSender(address caller, uint256 escrowId)',
  'error EscrowNotOpen(uint256 escrowId, uint8 currentStatus)',
  'error ReentrancyGuardReentrantCall()',
  'error SafeERC20FailedOperation(address token)',
]);
