import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { AdminShell, AdminButton, Field, inputCls } from "@/components/admin/AdminShell";
import { useSiteData } from "@/context/SiteContext";

export const Route = createFileRoute("/admin/contact")({ component: ContactAdmin });

function ContactAdmin() {
  const { siteData, updateSiteData } = useSiteData();
  const [contactData, setContactData] = useState(siteData);

  useEffect(() => {
    setContactData(siteData);
  }, [siteData]);

  const save = () => {
    updateSiteData(contactData);
    toast.success("Contact info saved successfully!");
  };

  return (
    <AdminShell title="Contact Info">
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Phone Number"><input className={inputCls} value={contactData.phone1} onChange={(e) => setContactData({ ...contactData, phone1: e.target.value })} /></Field>
          <Field label="Phone Number 2"><input className={inputCls} value={contactData.phone2} onChange={(e) => setContactData({ ...contactData, phone2: e.target.value })} /></Field>
          <Field label="Email"><input className={inputCls} value={contactData.email} onChange={(e) => setContactData({ ...contactData, email: e.target.value })} /></Field>
          <Field label="WhatsApp Number"><input className={inputCls} value={contactData.whatsapp} onChange={(e) => setContactData({ ...contactData, whatsapp: e.target.value })} /></Field>
          <Field label="Office Hours"><input className={inputCls} value={contactData.officeHours} onChange={(e) => setContactData({ ...contactData, officeHours: e.target.value })} /></Field>
          <Field label="Facebook URL"><input className={inputCls} value={contactData.facebook} onChange={(e) => setContactData({ ...contactData, facebook: e.target.value })} /></Field>
          <Field label="YouTube URL"><input className={inputCls} value={contactData.youtube} onChange={(e) => setContactData({ ...contactData, youtube: e.target.value })} /></Field>
          <Field label="Instagram URL"><input className={inputCls} value={contactData.instagram} onChange={(e) => setContactData({ ...contactData, instagram: e.target.value })} /></Field>
        </div>
        <div className="mt-4 grid gap-4">
          <Field label="Address"><textarea rows={2} className={inputCls} value={contactData.address} onChange={(e) => setContactData({ ...contactData, address: e.target.value })} /></Field>
          <Field label="Google Maps Embed Code"><textarea rows={4} className={inputCls} value={contactData.mapEmbed} onChange={(e) => setContactData({ ...contactData, mapEmbed: e.target.value })} /></Field>
        </div>
        <div className="mt-6 flex justify-end">
          <AdminButton onClick={save}>Save</AdminButton>
        </div>
      </div>
    </AdminShell>
  );
}