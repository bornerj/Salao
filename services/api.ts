
// URL provided by the user
const API_URL = "https://script.google.com/macros/s/AKfycbxITFBvKEc-3-8wVz0pxwyrk7rW5pZCAYjU9GB0qXWLMOd2BAMPOkUSkGCOPxwyeQTR/exec";

export interface ApiFormattedSlot {
  label: string;
  value: string;
}

export const jlrApi = {
  getServices: async () => {
    try {
      const res = await fetch(`${API_URL}?action=getServices`);
      return await res.json();
    } catch (e) {
      console.error("Error fetching services", e);
      return { status: 'error', data: [] };
    }
  },

  getUnits: async () => {
    try {
      const res = await fetch(`${API_URL}?action=getUnits`);
      return await res.json();
    } catch (e) {
      console.error("Error fetching units", e);
      return { status: 'error', data: [] };
    }
  },

  getSlots: async (unitName: string) => {
    try {
      // Add timestamp to prevent caching
      const res = await fetch(`${API_URL}?unidade=${encodeURIComponent(unitName)}&_=${Date.now()}`);
      return await res.json();
    } catch (e) {
      console.error("Error fetching slots", e);
      return { status: 'error', available_slots: {} };
    }
  },

  // --- ADMIN FUNCTIONS ---

  getBookings: async () => {
    try {
      const res = await fetch(`${API_URL}?action=getBookings&_=${Date.now()}`);
      return await res.json();
    } catch (e) {
      return { status: 'error', data: [] };
    }
  },

  getLeads: async () => {
    try {
      const res = await fetch(`${API_URL}?action=getLeads&_=${Date.now()}`);
      return await res.json();
    } catch (e) {
      return { status: 'error', data: [] };
    }
  },

  getSales: async () => {
    try {
      const res = await fetch(`${API_URL}?action=getSales&_=${Date.now()}`);
      return await res.json();
    } catch (e) {
      return { status: 'error', data: [] };
    }
  },

  deleteItem: async (rowIndex: number, sheetName: string) => {
    try {
      await fetch(API_URL, {
        method: 'POST',
        redirect: 'follow',
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action: 'delete', row: rowIndex, sheetName })
      });
      return { status: 'success' };
    } catch (e) {
      return { status: 'error' };
    }
  },

  clearAllBookings: async () => {
    try {
      await fetch(API_URL, {
        method: 'POST',
        redirect: 'follow',
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action: 'clearAll' })
      });
      return { status: 'success' };
    } catch (e) {
      return { status: 'error' };
    }
  },

  // --- SAVING ---

  saveBooking: async (data: any) => {
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        redirect: 'follow',
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(data)
      });
      return await res.json();
    } catch (e) {
      console.error("Error saving booking", e);
      return { status: 'error' };
    }
  },

  saveLead: async (data: { nome: string, telefone: string, email: string, action: string }) => {
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        redirect: 'follow',
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(data)
      });
      return await res.json(); 
    } catch (e) {
      console.error("Error saving lead", e);
      throw e;
    }
  },

  saveSale: async (data: { nome: string, telefone: string, email: string, plano: string, valor: number, action: string }) => {
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        redirect: 'follow',
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(data)
      });
      return await res.json();
    } catch (e) {
      console.error("Error saving sale", e);
      throw e;
    }
  }
};
