"use client";
import { useEffect, useState } from "react";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function PartnersPage() {
  const [partners, setPartners] = useState<any[]>([]);
  const [reqs, setReqs] = useState<any[]>([]);
  useEffect(() => {
    fetch("/api/partners").then((r) => r.json()).then(setPartners);
    fetch("/api/partner-requests/list").then((r) => r.json()).then(setReqs);
  }, []);
  async function sendRequest(toUserId: string) {
    await fetch("/api/partner-requests/send", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ toUserId }) });
    alert("Request sent");
  }
  async function respond(requestId: string, action: string) {
    await fetch("/api/partner-requests/respond", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ requestId, action }) });
    setReqs((r) => r.filter((x) => x.id !== requestId));
  }
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Find study partners</h1>
      {reqs.length > 0 && (
        <Card>
          <CardTitle>Incoming requests</CardTitle>
          <div className="mt-3 space-y-2">
            {reqs.map((r) => (
              <div key={r.id} className="flex items-center justify-between border border-border rounded-lg p-3">
                <div>
                  <p className="font-medium text-foreground">{r.fromUser?.name || r.fromUser?.email}</p>
                  <p className="text-xs text-muted">{r.fromUser?.profile?.college}</p>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" onClick={() => respond(r.id, "accept")}>Accept</Button>
                  <Button size="sm" variant="outline" onClick={() => respond(r.id, "reject")}>Reject</Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
      <div className="grid md:grid-cols-2 gap-4">
        {partners.map((p) => (
          <Card key={p.id}>
            <div className="flex items-start justify-between">
              <div>
                <CardTitle>{p.name}</CardTitle>
                <CardDescription>{p.college} · {p.department} · Year {p.year}</CardDescription>
              </div>
              <Badge variant="caramel">{p.score}% match</Badge>
            </div>
            {p.commonSubjects.length > 0 && <p className="text-xs text-muted mt-2">Common: {p.commonSubjects.join(", ")}</p>}
            <p className="text-sm text-muted mt-2">{p.bio}</p>
            <div className="mt-3">
              <Button size="sm" onClick={() => sendRequest(p.id)}>Connect</Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
