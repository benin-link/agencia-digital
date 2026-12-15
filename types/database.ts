// Types de la base, écrits à la main d'après supabase/migrations/2026121100*.sql
// au format de `supabase gen types typescript`. À régénérer avec la CLI dès
// qu'une instance est disponible :
//   npx supabase gen types typescript --local > web/types/database.ts

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

type Horodatage = string; // timestamptz au format ISO

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          nom_complet: string | null;
          telephone_whatsapp: string | null;
          role: Database["public"]["Enums"]["role_utilisateur"];
          consentement_conditions_at: Horodatage | null;
          created_at: Horodatage;
          updated_at: Horodatage;
        };
        Insert: {
          id: string;
          nom_complet?: string | null;
          telephone_whatsapp?: string | null;
          role?: Database["public"]["Enums"]["role_utilisateur"];
          consentement_conditions_at?: Horodatage | null;
          created_at?: Horodatage;
          updated_at?: Horodatage;
        };
        Update: {
          nom_complet?: string | null;
          telephone_whatsapp?: string | null;
          consentement_conditions_at?: Horodatage | null;
        };
        Relationships: [];
      };
      boutiques: {
        Row: {
          id: string;
          proprietaire_id: string | null;
          slug: string;
          nom: string;
          metier: Database["public"]["Enums"]["metier"];
          mode_commande: Database["public"]["Enums"]["mode_commande"];
          description: string | null;
          whatsapp: string;
          quartier: string | null;
          ville: string;
          horaires: Json;
          moyens_paiement: Json;
          logo_url: string | null;
          couverture_url: string | null;
          couleur_principale: string | null;
          devise: string;
          est_demo: boolean;
          statut: Database["public"]["Enums"]["statut_boutique"];
          created_at: Horodatage;
          updated_at: Horodatage;
        };
        Insert: {
          id?: string;
          proprietaire_id?: string | null;
          slug: string;
          nom: string;
          metier: Database["public"]["Enums"]["metier"];
          mode_commande?: Database["public"]["Enums"]["mode_commande"];
          description?: string | null;
          whatsapp: string;
          quartier?: string | null;
          ville?: string;
          horaires?: Json;
          moyens_paiement?: Json;
          logo_url?: string | null;
          couverture_url?: string | null;
          couleur_principale?: string | null;
          devise?: string;
          est_demo?: boolean;
          statut?: Database["public"]["Enums"]["statut_boutique"];
          created_at?: Horodatage;
          updated_at?: Horodatage;
        };
        Update: Partial<Database["public"]["Tables"]["boutiques"]["Insert"]>;
        Relationships: [];
      };
      produits: {
        Row: {
          id: string;
          boutique_id: string;
          nom: string;
          description: string | null;
          prix: number | null;
          duree_minutes: number | null;
          image_url: string | null;
          categorie: string | null;
          disponible: boolean;
          ordre: number;
          created_at: Horodatage;
          updated_at: Horodatage;
        };
        Insert: {
          id?: string;
          boutique_id: string;
          nom: string;
          description?: string | null;
          prix?: number | null;
          duree_minutes?: number | null;
          image_url?: string | null;
          categorie?: string | null;
          disponible?: boolean;
          ordre?: number;
          created_at?: Horodatage;
          updated_at?: Horodatage;
        };
        Update: Partial<Database["public"]["Tables"]["produits"]["Insert"]>;
        Relationships: [
          {
            foreignKeyName: "produits_boutique_id_fkey";
            columns: ["boutique_id"];
            isOneToOne: false;
            referencedRelation: "boutiques";
            referencedColumns: ["id"];
          },
        ];
      };
      commandes: {
        Row: {
          id: string;
          boutique_id: string;
          reference: string;
          type: Database["public"]["Enums"]["type_commande"];
          client_nom: string;
          client_telephone: string | null;
          client_quartier: string | null;
          note: string | null;
          rdv_souhaite_at: Horodatage | null;
          total_estime: number | null;
          statut: Database["public"]["Enums"]["statut_commande"];
          created_at: Horodatage;
          updated_at: Horodatage;
        };
        Insert: {
          id?: string;
          boutique_id: string;
          reference?: string;
          type?: Database["public"]["Enums"]["type_commande"];
          client_nom: string;
          client_telephone?: string | null;
          client_quartier?: string | null;
          note?: string | null;
          rdv_souhaite_at?: Horodatage | null;
          total_estime?: number | null;
          statut?: Database["public"]["Enums"]["statut_commande"];
          created_at?: Horodatage;
          updated_at?: Horodatage;
        };
        // Seul `statut` est modifiable par le vendeur (GRANT update (statut)).
        Update: { statut?: Database["public"]["Enums"]["statut_commande"] };
        Relationships: [
          {
            foreignKeyName: "commandes_boutique_id_fkey";
            columns: ["boutique_id"];
            isOneToOne: false;
            referencedRelation: "boutiques";
            referencedColumns: ["id"];
          },
        ];
      };
      commande_lignes: {
        Row: {
          id: string;
          commande_id: string;
          produit_id: string | null;
          nom_produit: string;
          prix_unitaire: number | null;
          quantite: number;
          created_at: Horodatage;
        };
        Insert: {
          id?: string;
          commande_id: string;
          produit_id?: string | null;
          nom_produit: string;
          prix_unitaire?: number | null;
          quantite: number;
          created_at?: Horodatage;
        };
        Update: Partial<Database["public"]["Tables"]["commande_lignes"]["Insert"]>;
        Relationships: [
          {
            foreignKeyName: "commande_lignes_commande_id_fkey";
            columns: ["commande_id"];
            isOneToOne: false;
            referencedRelation: "commandes";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "commande_lignes_produit_id_fkey";
            columns: ["produit_id"];
            isOneToOne: false;
            referencedRelation: "produits";
            referencedColumns: ["id"];
          },
        ];
      };
      liste_attente: {
        Row: {
          id: string;
          nom: string;
          telephone_whatsapp: string;
          email: string | null;
          nom_activite: string;
          type_activite: Database["public"]["Enums"]["type_activite"];
          metier: Database["public"]["Enums"]["metier"];
          besoin_principal: Database["public"]["Enums"]["besoin_principal"];
          canaux_actuels: string[];
          formule_souhaitee: Database["public"]["Enums"]["formule_souhaitee"];
          contenus_prets: Database["public"]["Enums"]["contenus_prets"];
          a_deja_un_domaine: boolean;
          delai_souhaite: Database["public"]["Enums"]["delai_souhaite"];
          services_lies_interesse: string[];
          message: string | null;
          source: string | null;
          consentement_contact: boolean;
          statut: Database["public"]["Enums"]["statut_liste_attente"];
          date_demarrage_annoncee: string | null;
          note_interne: string | null;
          created_at: Horodatage;
          updated_at: Horodatage;
        };
        // Colonnes autorisées à l'insertion publique (GRANT insert (...)).
        Insert: {
          nom: string;
          telephone_whatsapp: string;
          email?: string | null;
          nom_activite: string;
          type_activite: Database["public"]["Enums"]["type_activite"];
          metier: Database["public"]["Enums"]["metier"];
          besoin_principal: Database["public"]["Enums"]["besoin_principal"];
          canaux_actuels?: string[];
          formule_souhaitee?: Database["public"]["Enums"]["formule_souhaitee"];
          contenus_prets: Database["public"]["Enums"]["contenus_prets"];
          a_deja_un_domaine?: boolean;
          delai_souhaite: Database["public"]["Enums"]["delai_souhaite"];
          services_lies_interesse?: string[];
          message?: string | null;
          source?: string | null;
          consentement_contact: boolean;
        };
        Update: {
          statut?: Database["public"]["Enums"]["statut_liste_attente"];
          date_demarrage_annoncee?: string | null;
          note_interne?: string | null;
        };
        Relationships: [];
      };
      etudes_de_cas: {
        Row: {
          id: string;
          slug: string;
          nom_client: string;
          activite: string | null;
          metier: Database["public"]["Enums"]["metier"] | null;
          formule: Database["public"]["Enums"]["formule_agence"] | null;
          probleme: string | null;
          solution: string | null;
          mesures: Json;
          temoignage: string | null;
          accord_client_at: Horodatage | null;
          images: string[];
          publie: boolean;
          created_at: Horodatage;
          updated_at: Horodatage;
        };
        Insert: {
          id?: string;
          slug: string;
          nom_client: string;
          activite?: string | null;
          metier?: Database["public"]["Enums"]["metier"] | null;
          formule?: Database["public"]["Enums"]["formule_agence"] | null;
          probleme?: string | null;
          solution?: string | null;
          mesures?: Json;
          temoignage?: string | null;
          accord_client_at?: Horodatage | null;
          images?: string[];
          publie?: boolean;
        };
        Update: Partial<Database["public"]["Tables"]["etudes_de_cas"]["Insert"]>;
        Relationships: [];
      };
      abonnements_agence: {
        Row: {
          id: string;
          liste_attente_id: string | null;
          nom_client: string;
          formule: Database["public"]["Enums"]["formule_agence"];
          formule_depart: Database["public"]["Enums"]["formule_depart"] | null;
          mensualite: number | null;
          domaine: string | null;
          mise_en_ligne_le: string | null;
          statut: Database["public"]["Enums"]["statut_abonnement"];
          created_at: Horodatage;
          updated_at: Horodatage;
        };
        Insert: {
          id?: string;
          liste_attente_id?: string | null;
          nom_client: string;
          formule: Database["public"]["Enums"]["formule_agence"];
          formule_depart?: Database["public"]["Enums"]["formule_depart"] | null;
          mensualite?: number | null;
          domaine?: string | null;
          mise_en_ligne_le?: string | null;
          statut?: Database["public"]["Enums"]["statut_abonnement"];
        };
        Update: Partial<Database["public"]["Tables"]["abonnements_agence"]["Insert"]>;
        Relationships: [];
      };
      journal_admin: {
        Row: {
          id: string;
          auteur_id: string | null;
          action: string;
          cible_table: string | null;
          cible_id: string | null;
          details: Json;
          created_at: Horodatage;
        };
        Insert: {
          id?: string;
          auteur_id?: string | null;
          action: string;
          cible_table?: string | null;
          cible_id?: string | null;
          details?: Json;
        };
        Update: never;
        Relationships: [];
      };
    };
    Views: { [_ in never]: never };
    Functions: {
      creer_commande: {
        Args: {
          p_boutique_id: string;
          p_type: Database["public"]["Enums"]["type_commande"];
          p_client_nom: string;
          p_lignes: Json;
          p_client_telephone?: string | null;
          p_client_quartier?: string | null;
          p_note?: string | null;
          p_rdv_souhaite_at?: string | null;
        };
        Returns: {
          commande_id: string;
          reference: string;
          total_estime: number | null;
          whatsapp: string;
        }[];
      };
      est_admin: { Args: Record<string, never>; Returns: boolean };
    };
    Enums: {
      role_utilisateur: "vendeur" | "admin";
      metier: "beaute" | "mode" | "restauration" | "rendez_vous" | "autre";
      mode_commande: "panier" | "rendez_vous";
      statut_boutique: "brouillon" | "publiee" | "suspendue";
      type_commande: "commande" | "rendez_vous";
      statut_commande: "envoyee" | "confirmee" | "livree" | "annulee";
      type_activite: "vente_en_ligne" | "prestataire_services" | "marque_entreprise" | "autre";
      besoin_principal: "presenter" | "commandes" | "rendez_vous" | "gerer_activite";
      formule_souhaitee: "libre_service" | "standard" | "pro" | "premium" | "ne_sait_pas";
      contenus_prets: "oui" | "en_partie" | "non";
      delai_souhaite: "des_que_possible" | "ce_mois" | "plus_tard";
      statut_liste_attente: "nouveau" | "contacte" | "qualifie" | "planifie" | "client" | "abandonne";
      formule_agence: "standard" | "pro" | "premium";
      formule_depart: "A_trois_mois" | "B_depart_allege";
      statut_abonnement: "en_creation" | "actif" | "suspendu" | "arrete" | "rachete";
    };
    CompositeTypes: { [_ in never]: never };
  };
};

type Pub = Database["public"];
export type Tables<T extends keyof Pub["Tables"]> = Pub["Tables"][T]["Row"];
export type TablesInsert<T extends keyof Pub["Tables"]> = Pub["Tables"][T]["Insert"];
export type TablesUpdate<T extends keyof Pub["Tables"]> = Pub["Tables"][T]["Update"];
export type Enums<T extends keyof Pub["Enums"]> = Pub["Enums"][T];

export type Boutique = Tables<"boutiques">;
export type Produit = Tables<"produits">;
export type Commande = Tables<"commandes">;
export type CommandeLigne = Tables<"commande_lignes">;
export type Metier = Enums<"metier">;
export type StatutCommande = Enums<"statut_commande">;
export type StatutBoutique = Enums<"statut_boutique">;

export type TypeMoyenPaiement = "mtn_momo" | "moov_money" | "celtiis_cash" | "especes" | "autre";
export type MoyenPaiement = {
  type: TypeMoyenPaiement;
  numero?: string;
  nom_titulaire?: string;
  instructions?: string;
};
