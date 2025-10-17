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
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      catalogs: {
        Row: {
          category: string
          created_at: string
          description: string | null
          id: string
          image_url: string | null
          name: string
          price: number
          status: string
          stock: number | null
          updated_at: string
          user_id: string
        }
        Insert: {
          category: string
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          name: string
          price: number
          status?: string
          stock?: number | null
          updated_at?: string
          user_id: string
        }
        Update: {
          category?: string
          created_at?: string
          description?: string | null
          id?: string
          image_url?: string | null
          name?: string
          price?: number
          status?: string
          stock?: number | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      claims: {
        Row: {
          claim_number: string
          claim_type: string
          created_at: string
          description: string
          id: string
          order_id: string | null
          priority: string | null
          resolution: string | null
          status: string
          subject: string
          updated_at: string
          user_id: string
        }
        Insert: {
          claim_number: string
          claim_type: string
          created_at?: string
          description: string
          id?: string
          order_id?: string | null
          priority?: string | null
          resolution?: string | null
          status?: string
          subject: string
          updated_at?: string
          user_id: string
        }
        Update: {
          claim_number?: string
          claim_type?: string
          created_at?: string
          description?: string
          id?: string
          order_id?: string | null
          priority?: string | null
          resolution?: string | null
          status?: string
          subject?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "claims_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      deliveries: {
        Row: {
          address: string
          city: string
          created_at: string
          delivered_date: string | null
          delivery_number: string
          id: string
          notes: string | null
          order_id: string | null
          recipient_name: string
          recipient_phone: string | null
          scheduled_date: string | null
          signature: string | null
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          address: string
          city: string
          created_at?: string
          delivered_date?: string | null
          delivery_number: string
          id?: string
          notes?: string | null
          order_id?: string | null
          recipient_name: string
          recipient_phone?: string | null
          scheduled_date?: string | null
          signature?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          address?: string
          city?: string
          created_at?: string
          delivered_date?: string | null
          delivery_number?: string
          id?: string
          notes?: string | null
          order_id?: string | null
          recipient_name?: string
          recipient_phone?: string | null
          scheduled_date?: string | null
          signature?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "deliveries_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      delivery_zones: {
        Row: {
          code: string
          communes: number | null
          created_at: string
          delivery_time: string
          id: string
          name: string
          region: string
          status: string
          tariff: number
          updated_at: string
        }
        Insert: {
          code: string
          communes?: number | null
          created_at?: string
          delivery_time: string
          id?: string
          name: string
          region: string
          status?: string
          tariff: number
          updated_at?: string
        }
        Update: {
          code?: string
          communes?: number | null
          created_at?: string
          delivery_time?: string
          id?: string
          name?: string
          region?: string
          status?: string
          tariff?: number
          updated_at?: string
        }
        Relationships: []
      }
      documents: {
        Row: {
          created_at: string
          document_number: string | null
          document_type: string
          file_name: string
          file_size: number | null
          file_url: string
          id: string
          order_id: string | null
          user_id: string
        }
        Insert: {
          created_at?: string
          document_number?: string | null
          document_type: string
          file_name: string
          file_size?: number | null
          file_url: string
          id?: string
          order_id?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          document_number?: string | null
          document_type?: string
          file_name?: string
          file_size?: number | null
          file_url?: string
          id?: string
          order_id?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "documents_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      expenses: {
        Row: {
          amount: number
          created_at: string
          description: string | null
          expense_type: string
          id: string
          order_id: string | null
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          amount: number
          created_at?: string
          description?: string | null
          expense_type: string
          id?: string
          order_id?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          description?: string | null
          expense_type?: string
          id?: string
          order_id?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "expenses_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      invoices: {
        Row: {
          amount: number
          created_at: string
          due_date: string | null
          id: string
          invoice_number: string
          order_id: string | null
          paid_date: string | null
          status: string
          tax: number | null
          total: number
          updated_at: string
          user_id: string
        }
        Insert: {
          amount: number
          created_at?: string
          due_date?: string | null
          id?: string
          invoice_number: string
          order_id?: string | null
          paid_date?: string | null
          status?: string
          tax?: number | null
          total: number
          updated_at?: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string
          due_date?: string | null
          id?: string
          invoice_number?: string
          order_id?: string | null
          paid_date?: string | null
          status?: string
          tax?: number | null
          total?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "invoices_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      loads: {
        Row: {
          arrival_date: string | null
          created_at: string
          departure: string
          departure_date: string
          destination: string
          driver_name: string | null
          driver_phone: string | null
          id: string
          load_number: string
          status: string
          updated_at: string
          user_id: string
          vehicle_type: string
          volume: number | null
          weight: number
        }
        Insert: {
          arrival_date?: string | null
          created_at?: string
          departure: string
          departure_date: string
          destination: string
          driver_name?: string | null
          driver_phone?: string | null
          id?: string
          load_number: string
          status?: string
          updated_at?: string
          user_id: string
          vehicle_type: string
          volume?: number | null
          weight: number
        }
        Update: {
          arrival_date?: string | null
          created_at?: string
          departure?: string
          departure_date?: string
          destination?: string
          driver_name?: string | null
          driver_phone?: string | null
          id?: string
          load_number?: string
          status?: string
          updated_at?: string
          user_id?: string
          vehicle_type?: string
          volume?: number | null
          weight?: number
        }
        Relationships: []
      }
      orders: {
        Row: {
          amount: number
          created_at: string
          delivery_date: string | null
          departure: string
          destination: string
          id: string
          notes: string | null
          order_number: string
          package_count: number
          status: string
          updated_at: string
          user_id: string
          volume: number | null
          weight: number
        }
        Insert: {
          amount: number
          created_at?: string
          delivery_date?: string | null
          departure: string
          destination: string
          id?: string
          notes?: string | null
          order_number: string
          package_count?: number
          status?: string
          updated_at?: string
          user_id: string
          volume?: number | null
          weight: number
        }
        Update: {
          amount?: number
          created_at?: string
          delivery_date?: string | null
          departure?: string
          destination?: string
          id?: string
          notes?: string | null
          order_number?: string
          package_count?: number
          status?: string
          updated_at?: string
          user_id?: string
          volume?: number | null
          weight?: number
        }
        Relationships: []
      }
      profiles: {
        Row: {
          company: string | null
          created_at: string
          first_name: string | null
          id: string
          last_name: string | null
          phone: string | null
          role: Database["public"]["Enums"]["user_role"] | null
          updated_at: string
          user_id: string
        }
        Insert: {
          company?: string | null
          created_at?: string
          first_name?: string | null
          id?: string
          last_name?: string | null
          phone?: string | null
          role?: Database["public"]["Enums"]["user_role"] | null
          updated_at?: string
          user_id: string
        }
        Update: {
          company?: string | null
          created_at?: string
          first_name?: string | null
          id?: string
          last_name?: string | null
          phone?: string | null
          role?: Database["public"]["Enums"]["user_role"] | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      promotions: {
        Row: {
          code: string
          created_at: string
          description: string | null
          discount_type: string
          discount_value: number
          id: string
          max_discount: number | null
          min_amount: number | null
          status: string
          title: string
          updated_at: string
          usage_count: number | null
          usage_limit: number | null
          valid_from: string
          valid_until: string
        }
        Insert: {
          code: string
          created_at?: string
          description?: string | null
          discount_type: string
          discount_value: number
          id?: string
          max_discount?: number | null
          min_amount?: number | null
          status?: string
          title: string
          updated_at?: string
          usage_count?: number | null
          usage_limit?: number | null
          valid_from: string
          valid_until: string
        }
        Update: {
          code?: string
          created_at?: string
          description?: string | null
          discount_type?: string
          discount_value?: number
          id?: string
          max_discount?: number | null
          min_amount?: number | null
          status?: string
          title?: string
          updated_at?: string
          usage_count?: number | null
          usage_limit?: number | null
          valid_from?: string
          valid_until?: string
        }
        Relationships: []
      }
      quotes: {
        Row: {
          contact_email: string
          contact_name: string
          contact_phone: string | null
          created_at: string
          departure: string
          description: string | null
          destination: string
          dimensions: string | null
          id: string
          package_type: string | null
          status: string | null
          transport_mode: string
          updated_at: string
          urgency: string | null
          weight: string
        }
        Insert: {
          contact_email: string
          contact_name: string
          contact_phone?: string | null
          created_at?: string
          departure: string
          description?: string | null
          destination: string
          dimensions?: string | null
          id?: string
          package_type?: string | null
          status?: string | null
          transport_mode: string
          updated_at?: string
          urgency?: string | null
          weight: string
        }
        Update: {
          contact_email?: string
          contact_name?: string
          contact_phone?: string | null
          created_at?: string
          departure?: string
          description?: string | null
          destination?: string
          dimensions?: string | null
          id?: string
          package_type?: string | null
          status?: string | null
          transport_mode?: string
          updated_at?: string
          urgency?: string | null
          weight?: string
        }
        Relationships: []
      }
      shops: {
        Row: {
          address: string
          city: string
          created_at: string
          email: string | null
          id: string
          name: string
          phone: string | null
          status: string
          updated_at: string
          user_id: string
        }
        Insert: {
          address: string
          city: string
          created_at?: string
          email?: string | null
          id?: string
          name: string
          phone?: string | null
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          address?: string
          city?: string
          created_at?: string
          email?: string | null
          id?: string
          name?: string
          phone?: string | null
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      tracking: {
        Row: {
          created_at: string
          current_location: string | null
          estimated_delivery: string | null
          id: string
          last_update: string
          order_id: string
          status: string
          tracking_number: string
        }
        Insert: {
          created_at?: string
          current_location?: string | null
          estimated_delivery?: string | null
          id?: string
          last_update?: string
          order_id: string
          status?: string
          tracking_number: string
        }
        Update: {
          created_at?: string
          current_location?: string | null
          estimated_delivery?: string | null
          id?: string
          last_update?: string
          order_id?: string
          status?: string
          tracking_number?: string
        }
        Relationships: [
          {
            foreignKeyName: "tracking_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      warehouses: {
        Row: {
          address: string
          capacity: number | null
          city: string
          code: string
          created_at: string
          current_stock: number | null
          id: string
          name: string
          status: string
          updated_at: string
        }
        Insert: {
          address: string
          capacity?: number | null
          city: string
          code: string
          created_at?: string
          current_stock?: number | null
          id?: string
          name: string
          status?: string
          updated_at?: string
        }
        Update: {
          address?: string
          capacity?: number | null
          city?: string
          code?: string
          created_at?: string
          current_stock?: number | null
          id?: string
          name?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_user_role: {
        Args: { _user_id: string }
        Returns: Database["public"]["Enums"]["app_role"]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "client" | "developer"
      user_role: "client" | "admin" | "developer"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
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
      app_role: ["admin", "client", "developer"],
      user_role: ["client", "admin", "developer"],
    },
  },
} as const
