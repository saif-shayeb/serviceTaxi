import supabase from "../resource/dbcon";
const TABLE_NAME = "drivers";

export const createDriver = async (driverData) => {

    const { data, error } = await supabase
        .from(TABLE_NAME)
        .insert([driverData])
        .select();

    if (error) throw new Error(error.message);
    return data;

};

export const deleteDriver = async (driverId) => {
    const { data, error } = await supabase
        .from(TABLE_NAME)
        .delete
        .eq('id', driverId);
    if (error) throw new Error(error.message);
    return data;
};

export const updateDriver = async (id, driverUpdates) => {
    const { data, error } = await supabase
        .from(TABLE_NAME)
        .update(driverUpdates)
        .eq('driverid', id)
        .select();
    if (error) throw new Error(error.message);
    return data;
};
export const getDriverById = async (driverId) => {
    const { data, error } = await supabase
        .from(TABLE_NAME)
        .select()
        .eq('id', driverId);
    if (error) throw new Error(error.message);
    return data;
};

export const getAllDrivers = async () => {
    const { data, error } = await supabase
        .from(TABLE_NAME)
        .select();
    if (error) throw new Error(error.message);
    return data;
};

export const getDriverByLicenseNumber = async (licenseNumber) => {
    const { data, error } = await supabase
        .from(TABLE_NAME)
        .select()
        .eq('licenseid', licenseNumber);
    if (error) throw new Error(error.message);
    return data;
};

export const getDriversByStatus = async (status) => {
    const { data, error } = await supabase
        .from(TABLE_NAME)
        .select()
        .eq('status', status);
    if (error) throw new Error(error.message);
    return data;
};