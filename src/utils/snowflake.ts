let sequence = 0
let lastTimestamp = 0n

const EPOCH = 1700000000000n
const SEQUENCE_BITS = 12n
const SEQUENCE_MASK = (1n << SEQUENCE_BITS) - 1n

/**
 * 生成雪花算法风格的 ID（前端简化版）
 */
export function snowflakeId(): string {
  let timestamp = BigInt(Date.now())

  if (timestamp > lastTimestamp) {
    sequence = 0
    lastTimestamp = timestamp
  } else if (timestamp === lastTimestamp) {
    sequence = (sequence + 1) & Number(SEQUENCE_MASK)
    if (sequence === 0) timestamp++
  }

  lastTimestamp = timestamp

  const id = ((timestamp - EPOCH) << (SEQUENCE_BITS + 10n)) | BigInt(sequence)
  return id.toString()
}
