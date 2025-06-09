import { Controller, Get, Param, NotFoundException } from '@nestjs/common';
import { CountriesService, Country } from './countries.service';

@Controller('countries')
export class CountriesController {
  constructor(private readonly countriesService: CountriesService) {}

  @Get()
  getAllCountries(): Country[] {
    return this.countriesService.getAllCountries();
  }

  @Get(':code')
  getCountryByCode(@Param('code') code: string): Country {
    const country = this.countriesService.getCountryByCode(code.toUpperCase());
    if (!country) {
      throw new NotFoundException(`Country with code ${code} not found`);
    }
    return country;
  }
}