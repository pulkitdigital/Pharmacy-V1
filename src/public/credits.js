// Every photo that is not the pharmacy's own. Their licences ask for a credit, shown on the Photo credits page.
const wiki = 'https://commons.wikimedia.org/wiki/File:';
const BYSA4 = 'CC BY-SA 4.0', BY2 = 'CC BY 2.0';
/** Sample shop photos. They go away when the owner adds their own in the admin panel. */
export const SHOP = {
  '/demo/shop.jpg': ['A medicine shop in Kerala', 'Rathfelder', BYSA4, wiki + 'Small_pharmacy_in_Kerala.jpg'],
  '/demo/inside.jpg': ['Medicine shelves, India', 'HerryLawford', BY2, 'https://www.flickr.com/photos/32662631@N00/6779074382'],
  '/demo/evening.jpg': ['A pharmacy counter in Puttaparthi', 'HerryLawford', BY2, 'https://www.flickr.com/photos/32662631@N00/1734138524', true],
  '/demo/dispensing.jpg': ['A pharmacy in Varanasi', 'Jorge Royan', 'CC BY-SA 3.0', wiki + 'India_-_Varanasi_pharmacy_-_0822.jpg', true],
  '/demo/counter.jpg': ['A shop counter in Gangtok', 'flowcomm', BY2, 'https://commons.wikimedia.org/w/index.php?curid=47396121', true],
  '/demo/shelves.jpg': ['A glass counter in Gangtok', 'flowcomm', BY2, 'https://commons.wikimedia.org/w/index.php?curid=47396121'],
};
/** Product photos that belong to the design, used for every pharmacy. */
export const PRODUCT = {
  '/types/tablet.jpg': ['Tablets in strips', 'Tarasna0922', BYSA4, wiki + 'Blister_of_tablets.jpg'],
  '/types/capsule.jpg': ['Capsules in a strip', 'Maksym Kozlenko', BYSA4, wiki + 'Antibiotic_pills.jpg'],
  '/types/syrup.jpg': ['Syrups on a shop shelf', 'Rwebogora', BYSA4, wiki + 'Chest_congestion_syrups.jpg'],
  '/types/injection.jpg': ['Insulin pens', 'Marius Vassnes', BYSA4, wiki + 'Insulatard_insulin_pens.jpg'],
  '/types/sachet.jpg': ['Rehydration salts', 'James Heilman, MD', BYSA4, wiki + 'ORT_saches.JPG'],
  '/types/ointment.jpg': ['A tube of ointment', 'Cnbrb', BYSA4, wiki + 'Diprosalic_ointment_tube.jpeg'],
  '/types/bp.jpg': ['A blood pressure check', 'Shixart1985', BY2, wiki + 'Close-up_of_a_woman_using_a_blood_pressure_monitor.jpg'],
};
/** Said next to the photo itself: nobody in it works at this pharmacy. */
export const note = (src) => (SHOP[src] ? (SHOP[src][4] ? 'Sample photo. These are not our staff.' : 'Sample photo, not our shop.') : '');
