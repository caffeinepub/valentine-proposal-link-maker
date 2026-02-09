/**
 * Encodes a proposal ID (Uint8Array) to a URL-safe base64 string
 */
export function encodeProposalId(id: Uint8Array): string {
  const base64 = btoa(String.fromCharCode(...Array.from(id)));
  return base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
}

/**
 * Decodes a URL-safe base64 string back to a Uint8Array proposal ID
 */
export function decodeProposalId(encoded: string): Uint8Array {
  try {
    // Restore standard base64 format
    let base64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
    
    // Add padding if needed
    while (base64.length % 4) {
      base64 += '=';
    }
    
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  } catch (error) {
    throw new Error('Invalid proposal ID format');
  }
}
