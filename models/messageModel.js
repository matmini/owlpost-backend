// models/messageModel.js 

// A function that takes raw data from Supabase table and formats it 
export const formatMessage = (dbRow) => {
  return {
    id: dbRow.id, 
    senderId: dbRow.sender_id, 
    recipientId: dbRow.recipient_id,
    content: dbRow.content, 
    owlBreed: dbRow.owl_breed,
    arrivalDate: dbRow.arrival_date
  }
}