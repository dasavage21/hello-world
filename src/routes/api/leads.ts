import { createServerFn } from "@tanstack/react-start";
import { json } from "@tanstack/react-start";

interface LeadData {
  name: string;
  phone: string;
  email?: string;
  zip: string;
  service_type: string;
  description?: string;
  source?: string;
}

const submitLead = createServerFn({ method: "POST" }).handler(async (payload: unknown) => {
  try {
    const data = payload as LeadData;
    
    if (!data.name || !data.phone || !data.zip || !data.service_type) {
      return { success: false, error: "Missing required fields" };
    }

    const { execDb, generateId } = await import("~/utils/db");
    const id = generateId();

    await execDb(
      `INSERT INTO leads (id, site_id, name, email, phone, message, source, status, created_at, updated_at)
       VALUES ('${id}', 'lancaster-roofing', '${data.name.replace(/'/g, "''")}', '${(data.email ?? "").replace(/'/g, "''")}', '${data.phone.replace(/'/g, "''")}', '${(data.description ?? "").replace(/'/g, "''")}', '${data.source ?? "lancaster-roofing"}', 'new', datetime('now'), datetime('now'))`,
    );

    return { success: true, message: "Lead submitted successfully" };
  } catch (err) {
    return { success: false, error: "Failed to submit lead" };
  }
});

export { submitLead };