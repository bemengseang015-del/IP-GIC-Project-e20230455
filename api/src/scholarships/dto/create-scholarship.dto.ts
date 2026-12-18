import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsBoolean,
  IsDateString,
  IsUrl,
  Length,
  MaxLength,
  Matches,
} from 'class-validator';

export class CreateScholarshipDto {
  @IsString()
  @Length(3, 150)
  title!: string;

  @IsString()
  @Length(2, 100)
  provider!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(2000)
  description!: string;

  @IsString()
  @Length(2, 100)
  destinationCountry!: string;

  @IsString()
  @Length(2, 50)
  degreeLevel!: string;

  @IsString()
  @Length(2, 50)
  fundingType!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(2000)
  eligibilityRequirements!: string;

  @IsDateString({ strict: true })
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  applicationDeadline!: string;

  @IsUrl({
    protocols: ['http', 'https'],
    require_protocol: true,
  })
  officialApplicationUrl!: string;

  @IsOptional()
  @IsDateString()
  lastVerifiedAt?: string | null;

  @IsOptional()
  @IsBoolean()
  isPublished?: boolean;
}
