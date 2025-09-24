export async function verifyUserId(userId) {
  if (!userId) {
    throw new Error('User ID is required');
  }
  try {
    const response = await fetch(`/api/auth?id=${encodeURIComponent(userId)}`);
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error || `API returned ${response.status}`);
    }
    return data;
    
  } catch (error) {
    throw error;
  }
}