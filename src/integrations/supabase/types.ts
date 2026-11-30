export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      affiliates: {
        Row: {
          created_at: string
          current_period_start: string | null
          id: string
          is_active: boolean
          referral_code: string
          user_id: string
        }
        Insert: {
          created_at?: string
          current_period_start?: string | null
          id?: string
          is_active?: boolean
          referral_code: string
          user_id: string
        }
        Update: {
          created_at?: string
          current_period_start?: string | null
          id?: string
          is_active?: boolean
          referral_code?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "affiliates_user_id_profiles_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      message_templates: {
        Row: {
          body: string
          created_at: string
          id: string
          is_active: boolean
          template_key: string
          title: string
          updated_at: string
          updated_by: string | null
        }
        Insert: {
          body: string
          created_at?: string
          id?: string
          is_active?: boolean
          template_key: string
          title: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          is_active?: boolean
          template_key?: string
          title?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "message_templates_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          email: string | null
          full_name: string | null
          id: string
          phone: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id: string
          phone?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          email?: string | null
          full_name?: string | null
          id?: string
          phone?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      referral_events: {
        Row: {
          actor_user_id: string | null
          created_at: string
          event_data: Json | null
          event_type: string
          id: string
          referral_id: string | null
        }
        Insert: {
          actor_user_id?: string | null
          created_at?: string
          event_data?: Json | null
          event_type: string
          id?: string
          referral_id?: string | null
        }
        Update: {
          actor_user_id?: string | null
          created_at?: string
          event_data?: Json | null
          event_type?: string
          id?: string
          referral_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "referral_events_referral_id_fkey"
            columns: ["referral_id"]
            isOneToOne: false
            referencedRelation: "referrals"
            referencedColumns: ["id"]
          },
        ]
      }
      referrals: {
        Row: {
          affiliate_id: string
          confirmed_at: string | null
          created_at: string
          deal_value: number | null
          id: string
          rd_conversas_last_error: string | null
          rd_conversas_message_id: string | null
          rd_conversas_sent_at: string | null
          rd_conversas_status: string | null
          rd_conversas_status_at: string | null
          rd_conversas_status_payload: Json | null
          rdstation_contact_id: string | null
          rdstation_deal_id: string | null
          referred_email: string | null
          referred_email_normalized: string | null
          referred_name: string
          referred_phone: string
          referred_phone_normalized: string | null
          simplifica_client_id: number | null
          simplifica_match_method: string | null
          simplifica_match_pending: boolean
          simplifica_sale_date: string | null
          simplifica_sale_id: string | null
          simplifica_sale_payload: Json | null
          simplifica_sale_status: string | null
          simplifica_sale_total: number | null
          simplifica_synced_at: string | null
          status: string
        }
        Insert: {
          affiliate_id: string
          confirmed_at?: string | null
          created_at?: string
          deal_value?: number | null
          id?: string
          rd_conversas_last_error?: string | null
          rd_conversas_message_id?: string | null
          rd_conversas_sent_at?: string | null
          rd_conversas_status?: string | null
          rd_conversas_status_at?: string | null
          rd_conversas_status_payload?: Json | null
          rdstation_contact_id?: string | null
          rdstation_deal_id?: string | null
          referred_email?: string | null
          referred_email_normalized?: string | null
          referred_name: string
          referred_phone: string
          referred_phone_normalized?: string | null
          simplifica_client_id?: number | null
          simplifica_match_method?: string | null
          simplifica_match_pending?: boolean
          simplifica_sale_date?: string | null
          simplifica_sale_id?: string | null
          simplifica_sale_payload?: Json | null
          simplifica_sale_status?: string | null
          simplifica_sale_total?: number | null
          simplifica_synced_at?: string | null
          status?: string
        }
        Update: {
          affiliate_id?: string
          confirmed_at?: string | null
          created_at?: string
          deal_value?: number | null
          id?: string
          rd_conversas_last_error?: string | null
          rd_conversas_message_id?: string | null
          rd_conversas_sent_at?: string | null
          rd_conversas_status?: string | null
          rd_conversas_status_at?: string | null
          rd_conversas_status_payload?: Json | null
          rdstation_contact_id?: string | null
          rdstation_deal_id?: string | null
          referred_email?: string | null
          referred_email_normalized?: string | null
          referred_name?: string
          referred_phone?: string
          referred_phone_normalized?: string | null
          simplifica_client_id?: number | null
          simplifica_match_method?: string | null
          simplifica_match_pending?: boolean
          simplifica_sale_date?: string | null
          simplifica_sale_id?: string | null
          simplifica_sale_payload?: Json | null
          simplifica_sale_status?: string | null
          simplifica_sale_total?: number | null
          simplifica_synced_at?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "referrals_affiliate_id_fkey"
            columns: ["affiliate_id"]
            isOneToOne: false
            referencedRelation: "affiliates"
            referencedColumns: ["id"]
          },
        ]
      }
      reward_rules: {
        Row: {
          conversions_required: number
          created_at: string
          description: string | null
          display_order: number | null
          id: string
          image_url: string | null
          is_active: boolean
          name: string
          rd_conversas_templates: Json | null
          reward_type: string
          reward_value: string
        }
        Insert: {
          conversions_required?: number
          created_at?: string
          description?: string | null
          display_order?: number | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          name: string
          rd_conversas_templates?: Json | null
          reward_type?: string
          reward_value: string
        }
        Update: {
          conversions_required?: number
          created_at?: string
          description?: string | null
          display_order?: number | null
          id?: string
          image_url?: string | null
          is_active?: boolean
          name?: string
          rd_conversas_templates?: Json | null
          reward_type?: string
          reward_value?: string
        }
        Relationships: []
      }
      rewards: {
        Row: {
          affiliate_id: string
          awarded_at: string
          delivered_at: string | null
          id: string
          reward_rule_id: string
          status: string
        }
        Insert: {
          affiliate_id: string
          awarded_at?: string
          delivered_at?: string | null
          id?: string
          reward_rule_id: string
          status?: string
        }
        Update: {
          affiliate_id?: string
          awarded_at?: string
          delivered_at?: string | null
          id?: string
          reward_rule_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "rewards_affiliate_id_fkey"
            columns: ["affiliate_id"]
            isOneToOne: false
            referencedRelation: "affiliates"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "rewards_reward_rule_id_fkey"
            columns: ["reward_rule_id"]
            isOneToOne: false
            referencedRelation: "reward_rules"
            referencedColumns: ["id"]
          },
        ]
      }
      simplifica_sync_runs: {
        Row: {
          ambiguous_count: number
          completed_at: string | null
          converted_count: number
          details: Json | null
          error: string | null
          failed_count: number
          id: string
          ignored_count: number
          matched_count: number
          started_at: string
          triggered_by: string | null
        }
        Insert: {
          ambiguous_count?: number
          completed_at?: string | null
          converted_count?: number
          details?: Json | null
          error?: string | null
          failed_count?: number
          id?: string
          ignored_count?: number
          matched_count?: number
          started_at?: string
          triggered_by?: string | null
        }
        Update: {
          ambiguous_count?: number
          completed_at?: string | null
          converted_count?: number
          details?: Json | null
          error?: string | null
          failed_count?: number
          id?: string
          ignored_count?: number
          matched_count?: number
          started_at?: string
          triggered_by?: string | null
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_delete_affiliate: {
        Args: { p_affiliate_id: string }
        Returns: undefined
      }
      debug_current_role: { Args: never; Returns: string }
      ensure_my_affiliate: {
        Args: never
        Returns: {
          created_at: string
          current_period_start: string | null
          id: string
          is_active: boolean
          referral_code: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "affiliates"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      get_affiliate_by_code: {
        Args: { code: string }
        Returns: {
          id: string
          is_active: boolean
          referral_code: string
        }[]
      }
      get_affiliate_id_by_referral_code: {
        Args: { referral_code: string }
        Returns: string
      }
      get_affiliate_id_for_user: { Args: { _user_id: string }; Returns: string }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      normalize_phone: { Args: { p: string }; Returns: string }
    }
    Enums: {
      app_role: "admin" | "affiliate" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "affiliate", "user"],
    },
  },
} as const
