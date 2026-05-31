import { NextRequest, NextResponse } from "next/server";

import {
  isProviderCategory,
  isProviderCity
} from "@/lib/domain/provider-options";
import { providerService } from "@/lib/services/provider-service";
import type { ListProvidersRequestDto } from "@/types/provider";

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const category = searchParams.get("category");
  const city = searchParams.get("city");
  const featured = searchParams.get("featured");

  const params: ListProvidersRequestDto = {};

  if (category && isProviderCategory(category)) {
    params.category = category;
  }

  if (city && isProviderCity(city)) {
    params.city = city;
  }

  if (featured === "true" || featured === "false") {
    params.featured = featured === "true";
  }

  const response = await providerService.listProviders(params);

  return NextResponse.json(response);
}
