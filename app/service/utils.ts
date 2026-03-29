import { Object } from 'lodash'

export const getGST = (data: any = [], type = 'Jobwork') => {
  return data?.find((d: any) => d?.transaction_type === type)
}

export const calculateGstSecond = (data: any, sellerState: any, buyerState: any) => {
  const results = data.map((item: any) => {
    const taxableAmount = parseFloat(item.taxable_amount) || 0
    const cgstPercent = parseFloat(item.cgst_percent) || 0
    const sgstPercent = parseFloat(item.sgst_percent) || 0
    const igstPercent = parseFloat(item.igst_percent) || 0

    // Case-insensitive comparison
    const isInterState = sellerState?.trim().toUpperCase() !== buyerState?.trim().toUpperCase()

    let cgstAmount = 0,
      sgstAmount = 0,
      igstAmount = 0,
      igstRate = 0

    if (isInterState) {
      // Apply IGST for inter-state
      igstRate = igstPercent || cgstPercent + sgstPercent
      igstAmount = (taxableAmount * igstRate) / 100
    } else {
      // Apply CGST + SGST for intra-state
      cgstAmount = (taxableAmount * cgstPercent) / 100
      sgstAmount = (taxableAmount * sgstPercent) / 100
      igstRate = cgstPercent + sgstPercent // show combined rate
    }

    const totalAmount = taxableAmount + cgstAmount + sgstAmount + igstAmount

    return {
      taxable_amount: taxableAmount,
      cgst_rate: cgstPercent,
      cgst_amount: parseFloat(cgstAmount.toFixed(2)),
      sgst_rate: sgstPercent,
      sgst_amount: parseFloat(sgstAmount.toFixed(2)),
      igst_rate: igstRate,
      igst_amount: parseFloat(igstAmount.toFixed(2)),
      total_amount: parseFloat(totalAmount.toFixed(2)),
      is_inter_state: isInterState
    }
  })

  return results
}

export function removeKeys(obj: { [key: string]: string | number }, keys: string[] = []) {
  const newObj = { ...obj }
  keys.forEach(k => delete newObj[k])
  return newObj
}
