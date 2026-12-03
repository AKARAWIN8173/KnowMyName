// เปิดป๊อปอัพติดต่อจากที่ไหนก็ได้ในเว็บ (Navbar เป็นตัวรับ event และแสดง ContactModal)
export const CONTACT_EVENT = 'open-contact';

export const openContact = () => window.dispatchEvent(new Event(CONTACT_EVENT));
