import { CreateCityDto } from './dto/create-city.dto';
import { UpdateCityDto } from './dto/update-city.dto';
import { Repository } from 'typeorm';
import { City } from './entities/city.entity';
export declare class CitiesService {
    private readonly citiesRepository;
    constructor(citiesRepository: Repository<City>);
    create(createCityDto: CreateCityDto): Promise<City>;
    findAll(page?: number, limit?: number): Promise<{
        data: City[];
        total: number;
        page: number;
        lastPage: number;
    }>;
    findOne(id: number): Promise<City | null>;
    update(id: number, updateCityDto: UpdateCityDto): Promise<City>;
    remove(id: number): Promise<City>;
}
