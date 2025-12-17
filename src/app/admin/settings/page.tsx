"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useEffect, useState } from "react";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "@/services/firebase";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";
import type { AppSettings } from "@/types";

const settingsFormSchema = z.object({
  appName: z.string().min(2, "App name must be at least 2 characters."),
  appDescription: z.string().min(10, "Description must be at least 10 characters."),
  timeZone: z.string().min(2, "Time zone is required."),
});

export default function AdminSettingsPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  
  const form = useForm<z.infer<typeof settingsFormSchema>>({
    resolver: zodResolver(settingsFormSchema),
    defaultValues: {
      appName: "",
      appDescription: "",
      timeZone: "",
    },
  });

  useEffect(() => {
    async function fetchSettings() {
      setLoading(true);
      try {
        const settingsRef = doc(db, 'settings', 'app-config');
        const docSnap = await getDoc(settingsRef);
        if (docSnap.exists()) {
          form.reset(docSnap.data() as AppSettings);
        } else {
            console.log("No settings document found. Using default form values.");
        }
      } catch (error) {
        console.error("Error fetching settings:", error);
        toast({
          title: "Error",
          description: "Could not load application settings.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    }
    fetchSettings();
  }, [form, toast]);


  async function onSubmit(values: z.infer<typeof settingsFormSchema>) {
    try {
        const settingsRef = doc(db, 'settings', 'app-config');
        await setDoc(settingsRef, values, { merge: true });
        toast({ title: "Settings Saved", description: "Application settings have been updated." });
    } catch (error: any) {
        toast({ 
            title: "Save Failed", 
            description: error.message || "Could not save settings.",
            variant: "destructive"
        });
    }
  }

  if (loading) {
      return (
          <Card>
              <CardHeader>
                  <Skeleton className="h-8 w-48" />
                  <Skeleton className="h-4 w-64 mt-1" />
              </CardHeader>
              <CardContent className="space-y-6">
                  <div className="space-y-2">
                      <Skeleton className="h-4 w-24" />
                      <Skeleton className="h-10 w-full" />
                  </div>
                   <div className="space-y-2">
                      <Skeleton className="h-4 w-24" />
                      <Skeleton className="h-10 w-full" />
                  </div>
                   <div className="space-y-2">
                      <Skeleton className="h-4 w-24" />
                      <Skeleton className="h-10 w-full" />
                  </div>
                  <Skeleton className="h-10 w-32" />
              </CardContent>
          </Card>
      )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Application Settings</CardTitle>
        <CardDescription>Manage your application's general settings.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField control={form.control} name="appName" render={({ field }) => (
              <FormItem>
                <FormLabel>Application Name</FormLabel>
                <FormControl><Input {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="appDescription" render={({ field }) => (
              <FormItem>
                <FormLabel>Application Description</FormLabel>
                <FormControl><Input {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <FormField control={form.control} name="timeZone" render={({ field }) => (
              <FormItem>
                <FormLabel>Time Zone</FormLabel>
                <FormControl><Input {...field} placeholder="e.g., America/New_York" /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
            <Button type="submit">Save Settings</Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
