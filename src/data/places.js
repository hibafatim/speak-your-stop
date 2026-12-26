// Karachi areas and landmarks. Coordinates are approximate. These are NOT bus stops or routes.
export const places=`Saddar,24.856,67.021
Empress Market,24.862,67.029
Cantt Station,24.845,67.043
City Station,24.849,66.999
Tower (Merewether),24.849,66.996
Boulton Market,24.852,67.002
I.I. Chundrigar Road,24.850,67.005
Burns Road,24.854,67.016
Mazar-e-Quaid,24.875,67.040
Numaish Chowrangi,24.872,67.033
Garden,24.877,67.022
Lyari,24.871,66.999
Kharadar,24.851,66.993
Keamari,24.819,66.976
Clifton,24.814,67.030
Teen Talwar,24.834,67.034
Do Talwar,24.822,67.034
Sea View,24.791,67.047
Dolmen Mall Clifton,24.802,67.030
DHA Phase 2,24.830,67.065
DHA Phase 6,24.798,67.062
PECHS,24.868,67.060
Tariq Road,24.872,67.058
Bahadurabad,24.882,67.070
Shahrah-e-Faisal (Nursery),24.862,67.068
Karsaz,24.877,67.095
Drigh Road Station,24.886,67.126
Jinnah International Airport,24.901,67.168
Malir Cantt,24.941,67.206
Malir,24.894,67.198
Model Colony,24.903,67.185
Shah Faisal Colony,24.877,67.152
Landhi,24.846,67.210
Korangi,24.831,67.131
Korangi Crossing,24.824,67.122
Steel Town,24.854,67.350
Quaidabad,24.858,67.207
Gulshan-e-Iqbal,24.920,67.092
NIPA Chowrangi,24.918,67.097
Hassan Square,24.901,67.073
Expo Centre,24.902,67.075
Civic Centre,24.899,67.072
University of Karachi,24.941,67.121
NED University,24.933,67.112
Aga Khan University Hospital,24.892,67.074
Safoora Chowrangi,24.946,67.152
Gulistan-e-Johar,24.913,67.127
Johar Mor,24.903,67.116
Scheme 33,24.975,67.135
Liaquatabad,24.908,67.042
Teen Hatti,24.887,67.040
Karimabad,24.921,67.060
Ayesha Manzil,24.927,67.064
Water Pump,24.933,67.074
Sohrab Goth,24.954,67.087
Federal B Area,24.933,67.070
Nazimabad,24.912,67.031
North Nazimabad,24.940,67.040
Five Star Chowrangi,24.945,67.047
Nagan Chowrangi,24.965,67.067
North Karachi,24.975,67.065
New Karachi,24.990,67.068
Surjani Town,25.017,67.064
Buffer Zone,24.956,67.066
Orangi Town,24.950,66.990
Banaras Chowk,24.928,66.999
SITE Area,24.895,67.000
Baldia Town,24.925,66.955
Hawksbay,24.860,66.870`.split('\n').map(l=>{const[name,lat,lng]=l.split(',');return{name,lat:+lat,lng:+lng}})
