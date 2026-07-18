"use client";

import { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MOROCCAN_PHONE_REGEX, SCHOOL_LEVELS } from "@/lib/constants";
import { createClient } from "@/utils/supabase/client";
import type { School } from "@/types/exam";

const leadSchema = z.object({
  fullname: z
    .string()
    .trim()
    .min(2, "Le nom complet est obligatoire.")
    .max(120, "Le nom est trop long."),
  phone: z
    .string()
    .trim()
    .regex(
      MOROCCAN_PHONE_REGEX,
      "Numéro invalide. Format attendu : 06XXXXXXXX.",
    ),
  email: z
    .string()
    .trim()
    .email("Adresse e-mail invalide.")
    .optional()
    .or(z.literal("")),
  level: z.enum(SCHOOL_LEVELS, {
    error: "Sélectionnez un niveau scolaire.",
  }),
  school: z.string().min(1, "Sélectionnez un établissement."),
});

type LeadFormValues = z.infer<typeof leadSchema>;

type StudentLeadFormProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  examId: string;
  defaultSchoolSlug: string;
  schools: Pick<School, "name" | "slug">[];
  onSuccess: () => void;
};

export function StudentLeadForm({
  open,
  onOpenChange,
  examId,
  defaultSchoolSlug,
  schools,
  onSuccess,
}: StudentLeadFormProps) {
  const [submitError, setSubmitError] = useState<string | null>(null);

  const form = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      fullname: "",
      phone: "",
      email: "",
      school: defaultSchoolSlug,
    },
  });

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = form;

  async function onSubmit(values: LeadFormValues) {
    setSubmitError(null);
    const supabase = createClient();

    const { error } = await supabase.from("student_leads").insert({
      fullname: values.fullname,
      phone: values.phone,
      email: values.email ? values.email : null,
      school: values.school,
      level: values.level,
      exam_id: examId,
    });

    if (error) {
      setSubmitError(
        "Impossible d'enregistrer vos informations. Veuillez réessayer.",
      );
      return;
    }

    reset({
      fullname: "",
      phone: "",
      email: "",
      school: defaultSchoolSlug,
    });
    onOpenChange(false);
    onSuccess();
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <DialogHeader>
            <DialogTitle>Accéder à l&apos;examen</DialogTitle>
            <DialogDescription>
              Remplissez ces informations pour consulter le document
              gratuitement.
            </DialogDescription>
          </DialogHeader>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-4 space-y-4"
            noValidate
          >
            <div className="space-y-2">
              <Label htmlFor="fullname">Nom complet</Label>
              <Input
                id="fullname"
                placeholder="Ex. Sara Benali"
                autoComplete="name"
                {...register("fullname")}
              />
              {errors.fullname && (
                <p className="text-sm text-red-600">{errors.fullname.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Numéro de téléphone</Label>
              <Input
                id="phone"
                placeholder="06XXXXXXXX"
                inputMode="tel"
                autoComplete="tel"
                {...register("phone")}
              />
              {errors.phone && (
                <p className="text-sm text-red-600">{errors.phone.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">
                Email{" "}
                <span className="font-normal text-zinc-400">(optionnel)</span>
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="exemple@email.com"
                autoComplete="email"
                {...register("email")}
              />
              {errors.email && (
                <p className="text-sm text-red-600">{errors.email.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label>Niveau scolaire</Label>
              <Controller
                control={control}
                name="level"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger aria-label="Niveau scolaire">
                      <SelectValue placeholder="Choisir un niveau" />
                    </SelectTrigger>
                    <SelectContent>
                      {SCHOOL_LEVELS.map((level) => (
                        <SelectItem key={level} value={level}>
                          {level}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.level && (
                <p className="text-sm text-red-600">{errors.level.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label>Établissement fréquenté</Label>
              <Controller
                control={control}
                name="school"
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger aria-label="Établissement fréquenté">
                      <SelectValue placeholder="Choisir un établissement" />
                    </SelectTrigger>
                    <SelectContent>
                      {schools.map((school) => (
                        <SelectItem key={school.slug} value={school.slug}>
                          {school.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.school && (
                <p className="text-sm text-red-600">{errors.school.message}</p>
              )}
            </div>

            {submitError && (
              <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
                {submitError}
              </p>
            )}

            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="animate-spin" />
                  Enregistrement…
                </>
              ) : (
                "Voir l'examen"
              )}
            </Button>
          </form>
        </motion.div>
      </DialogContent>
    </Dialog>
  );
}
