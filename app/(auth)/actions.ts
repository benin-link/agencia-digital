"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { creerClientServeur } from "@/lib/supabase/server";
import { cheminSuivantSur, MESSAGE_SERVICE_NON_CONFIGURE, urlDuSite } from "@/lib/supabase/config";
import { ipDepuisEntetes, limiter, MESSAGE_TROP_DE_TENTATIVES } from "@/lib/limitation-debit";

export type EtatConnexion = { statut: "initial" | "envoye" | "erreur"; message?: string };

export async function envoyerLienMagique(_prec: EtatConnexion, formData: FormData): Promise<EtatConnexion> {
  const email = z.string().trim().toLowerCase().max(254).email().safeParse(formData.get("email"));
  if (!email.success) return { statut: "erreur", message: "Cette adresse ne semble pas correcte. Vérifiez-la." };

  const ip = ipDepuisEntetes(await headers());
  if (
    !limiter(`connexion:ip:${ip}`, 5, 10 * 60 * 1000).autorise ||
    !limiter(`connexion:email:${email.data}`, 3, 10 * 60 * 1000).autorise
  ) {
    return { statut: "erreur", message: MESSAGE_TROP_DE_TENTATIVES };
  }

  const supabase = await creerClientServeur();
  if (!supabase) return { statut: "erreur", message: MESSAGE_SERVICE_NON_CONFIGURE };

  const suivant = cheminSuivantSur(String(formData.get("suivant") ?? ""));
  const { error } = await supabase.auth.signInWithOtp({
    email: email.data,
    options: {
      shouldCreateUser: true,
      emailRedirectTo: `${urlDuSite()}/auth/callback?suivant=${encodeURIComponent(suivant)}`,
    },
  });
  if (error) {
    console.error("[connexion] signInWithOtp", error.status, error.message);
    if (error.status === 429) return { statut: "erreur", message: MESSAGE_TROP_DE_TENTATIVES };
    return {
      statut: "erreur",
      message: "Un problème de notre côté. Réessayez dans un instant, et si cela continue, écrivez-nous sur WhatsApp.",
    };
  }
  return { statut: "envoye" };
}

export async function seDeconnecter() {
  const supabase = await creerClientServeur();
  if (supabase) await supabase.auth.signOut();
  redirect("/connexion?deconnecte=1");
}
