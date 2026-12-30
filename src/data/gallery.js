// Verified, deduplicated photo gallery mapped from public/photos/
// Duplicates (exact MD5 and visually identical WhatsApp copies) and blurry/dark shots excluded.

const wa = (t) => `./photos/WhatsApp Image 2026-12-26 at ${t}.jpeg`;

export const galleryCategories = {
  "Plants & Systems": [
    {
      src: "./photos/1.jpg",
      caption: "Inclined fuel handling belt conveyor gantry",
    },
    {
      src: "./photos/2.jpg",
      caption: "Complete boiler house and conveyor system",
    },
    {
      src: "./photos/3.jpg",
      caption: "Storage hoppers and ash handling structure",
    },
    { src: "./photos/4.jpg", caption: "Bunker and feeding tower" },
    { src: "./photos/7.jpg", caption: "Vertical tower and elevator structure" },
    { src: "./photos/8.jpg", caption: "Twin hopper and dust collection unit" },
    {
      src: wa("12.10.22 PM"),
      caption: "Storage silo and material handling tower",
    },
    {
      src: wa("12.10.24 PM"),
      caption: "Industrial plant with chimney, ESP and conveyors",
    },
    {
      src: wa("12.10.25 PM"),
      caption: "Panoramic view of fuel handling plant",
    },
    {
      src: wa("12.10.27 PM"),
      caption: "Cylindrical silos and overhead conveyor gallery",
    },
    { src: wa("12.10.28 PM"), caption: "Long inclined belt conveyor truss" },
    { src: wa("12.10.31 PM"), caption: "Industrial boiler tower and ducting" },
    {
      src: wa("12.10.47 PM (1)"),
      caption: "Power plant with chimney and elevated conveyor",
    },
    { src: wa("12.10.49 PM"), caption: "Hopper, ESP and conveyor gantry" },
    {
      src: wa("12.10.50 PM (1)"),
      caption: "Plant corridor with silos and overhead conveyor",
    },
    {
      src: wa("12.10.52 PM (2)"),
      caption: "Crusher house and elevated transfer conveyor",
    },
    {
      src: wa("12.10.53 PM"),
      caption: "Plant shed with overhead fuel conveyor",
    },
    {
      src: wa("12.10.54 PM (2)"),
      caption: "Elevated conveyor leading to transfer tower",
    },
    {
      src: wa("12.10.56 PM (1)"),
      caption: "Plant installation with silos and conveyor bridge",
    },
    {
      src: wa("12.11.02 PM"),
      caption: "Completed plant facility and storage silos",
    },
  ],
  "Ash Handling & Equipment": [
    {
      src: "./photos/73.jpg",
      caption: "Pneumatic ash conveying piping, valves and instrumentation",
    },
    {
      src: wa("12.10.52 PM"),
      caption: "Pneumatic ash conveying vessels beneath hopper",
    },
    {
      src: wa("12.10.57 PM"),
      caption: "Ash hopper outlets and transmitter assembly",
    },
    { src: wa("12.10.50 PM"), caption: "Twin dry fly ash storage silos" },
    {
      src: wa("12.11.00 PM"),
      caption: "Pressurized ash handling manifold and vessels",
    },
    {
      src: wa("12.11.06 PM"),
      caption: "Belt conveyor trough with idlers and walkway",
    },
    {
      src: wa("12.11.05 PM (1)"),
      caption: "Inclined belt conveyor erection inside plant",
    },
    {
      src: wa("12.10.49 PM (1)"),
      caption: "Inclined submerged ash conveyor casing",
    },
    {
      src: wa("12.10.49 PM (2)"),
      caption: "Enclosed screw/rotary feeder discharge manifold",
    },
    {
      src: wa("12.10.58 PM"),
      caption: "Boiler pressure part tube panels at site",
    },
    {
      src: wa("12.10.54 PM (1)"),
      caption: "Boiler house with ducting and ash piping",
    },
    {
      src: wa("12.10.55 PM (1)"),
      caption: "Ash handling plant structural bay",
    },
    {
      src: wa("12.10.55 PM"),
      caption: "Fuel receiving hopper, grate and feeding conveyor",
    },
    {
      src: wa("12.10.52 PM (1)"),
      caption: "Shredder / crusher spiked rotor assembly",
    },
    { src: wa("12.11.00 PM (1)"), caption: "Boiler pressure part tube bank" },
    {
      src: wa("12.10.11 PM"),
      caption: "Industrial centrifugal blower fan and ducting",
    },
  ],
  "Erection at Site": [
    {
      src: "./photos/11.jpg",
      caption: "Conveyor truss and idler assembly at site",
    },
    { src: "./photos/14.jpg", caption: "Belt conveyor alignment by site team" },
    { src: "./photos/17.jpg", caption: "Heavy plant steel structure erection" },
    {
      src: "./photos/75.jpg",
      caption: "Multi-bay structural erection progress",
    },
    {
      src: "./photos/90.jpg",
      caption: "Heavy structural girders at site yard",
    },
    {
      src: wa("12.10.12 PM (1)"),
      caption: "Site engineers assembling conveyor truss",
    },
    {
      src: wa("12.10.24 PM (1)"),
      caption: "Civil foundation and RCC bunker structure",
    },
    {
      src: wa("12.10.27 PM (1)"),
      caption: "Crane lifting conveyor stringer at site",
    },
    { src: wa("12.10.29 PM"), caption: "Conveyor gallery frame installation" },
    {
      src: wa("12.10.40 PM (1)"),
      caption: "RCC structure and plant erection bay",
    },
    {
      src: wa("12.10.51 PM (1)"),
      caption: "Shed structure and industrial piping erection",
    },
    {
      src: wa("12.10.51 PM"),
      caption: "Structural steel and pipeline layout at site",
    },
    { src: wa("12.10.53 PM (1)"), caption: "Chimney and crane erection" },
    {
      src: wa("12.10.58 PM (1)"),
      caption: "Fabricated silo shell rings at site",
    },
    {
      src: wa("12.10.59 PM (1)"),
      caption: "Conveyor truss girder fabrication yard",
    },
    { src: wa("12.10.59 PM"), caption: "Boiler tower steel erection" },
    {
      src: wa("12.11.00 PM (2)"),
      caption: "Plant bays and chimney under construction",
    },
    { src: wa("12.11.01 PM (1)"), caption: "Column and beam erection" },
    { src: wa("12.11.01 PM"), caption: "Silo shell erection at site" },
    {
      src: wa("12.11.02 PM (1)"),
      caption: "Boiler structure erection at dusk",
    },
    {
      src: wa("12.11.02 PM (2)"),
      caption: "Heavy steel girder fabrication yard",
    },
    {
      src: wa("12.11.03 PM (1)"),
      caption: "Structural beams and conveyor trusses",
    },
    { src: wa("12.11.04 PM (1)"), caption: "Conveyor truss welding at site" },
    { src: wa("12.11.04 PM"), caption: "Truss assembly and fabrication" },
  ],
  "Workshop & Dispatch": [
    { src: "./photos/47.jpg", caption: "Main steel fabrication workshop" },
    { src: "./photos/50.jpg", caption: "Painted conveyor frames assembly bay" },
    { src: "./photos/35.jpg", caption: "Packed components ready for dispatch" },
    { src: "./photos/42.jpg", caption: "Loaded trailer dispatch at night" },
    {
      src: wa("12.10.21 PM"),
      caption: "Heavy trailer loaded with wrapped equipment",
    },
    { src: wa("12.10.32 PM"), caption: "Finished conveyor stringer frames" },
    {
      src: wa("12.10.33 PM (1)"),
      caption: "Workshop floor inspection and cutting",
    },
    { src: wa("12.10.34 PM (1)"), caption: "Pipe and roller raw material bay" },
    {
      src: wa("12.10.35 PM (1)"),
      caption: "Batch of fabricated idler rollers",
    },
    { src: wa("12.10.36 PM (1)"), caption: "Wrapped steel component bundle" },
    { src: wa("12.10.36 PM"), caption: "Painted red idler brackets batch" },
    { src: wa("12.10.37 PM"), caption: "Stacked conveyor idler frames" },
    {
      src: wa("12.10.38 PM (1)"),
      caption: "Wooden crating and workshop assembly",
    },
    { src: wa("12.10.38 PM"), caption: "Idler brackets and fabrication stock" },
    { src: wa("12.10.39 PM (1)"), caption: "Fabricated hopper and chute box" },
    { src: wa("12.10.39 PM"), caption: "Trailer dispatch loading" },
    {
      src: wa("12.10.40 PM (2)"),
      caption: "Strapped pallet with dispatch label",
    },
    {
      src: wa("12.10.41 PM (1)"),
      caption: "Packed rollers with QC inspection slip",
    },
    { src: wa("12.10.41 PM"), caption: "Wrapped idler frames with QC tags" },
    {
      src: wa("12.10.42 PM (1)"),
      caption: "Palletized frames with packing list",
    },
    {
      src: wa("12.10.45 PM (1)"),
      caption: "Workshop welding and bracket fabrication",
    },
    {
      src: wa("12.10.48 PM"),
      caption: "Fabricated crusher casing and dispatch crates",
    },
  ],
};

export const allGalleryPhotos = Object.entries(galleryCategories).flatMap(
  ([category, items]) => items.map((item) => ({ ...item, category })),
);
