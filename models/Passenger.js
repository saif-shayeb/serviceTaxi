import supabase from "../resource/dbcon";
const TABLE_NAME = "passengers";

export const createPassenger = async (passengerData) => {

    const { data, error } = await supabase
        .from(TABLE_NAME)
        .insert([passengerData])
        .select();  
    if (error) throw new Error(error.message);
    return data;
};

export const deletePassenger = async (passengerId) => {
    const { data, error } = await supabase
        .from(TABLE_NAME)   
        .delete()
        .eq('id', passengerId);
    if (error) throw new Error(error.message);
    return data;
};


