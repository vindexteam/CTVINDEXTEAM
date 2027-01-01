const R=(v,d=0)=>Math.round(v*10**d+Math.sign(v)*1e-7)/10**d,Position={Front:0,Rear:1},GetPosition=w=>w<2?0:1;
const CONV={
"amr_v8_vantage_gt3":(()=>{const casters=[
            10.7,
            10.9,
            11.1,
            11.3,
            11.5,
            11.6,
            11.8,
            12.0,
            12.2,
            12.4,
            12.5,
            12.7,
            12.9,(function(){
const R=(v,d=0)=>Math.round(v*10**d+Math.sign(v)*1e-7)/10**d,Position={Front:0,Rear:1},GetPosition=w=>w<2?0:1;
const CONV={
"amr_v8_vantage_gt3":(()=>{const casters=[
            10.7,
            10.9,
            11.1,
            11.3,
            11.5,
            11.6,
            11.8,
            12.0,
            12.2,
            12.4,
            12.5,
            12.7,
            12.9,
            13.1,
            13.3,
            13.4,
            13.6,
            13.8,
            14.0,
            14.2,
            14.3,
            14.5,
            14.7,
            14.9,
            15.0,
            15.2,
            15.4,
            15.6,
            15.7,
            15.9,
            16.1
        ];const wheelRateFronts=[115000, 125000, 135000, 145000, 155000, 165000, 175000, 185000];const wheelRateRears=[105000, 115000, 125000, 135000, 145000, 155000, 165000, 175000, 185000, 195000];const fronts=[115000, 125000, 135000, 145000, 155000, 165000, 175000, 185000];const rears=[105000, 115000, 125000, 135000, 145000, 155000, 165000, 175000, 185000, 195000];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-4 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-3.5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){
            return R(-0.4 + 0.01 * rawValue[wheel], 2);
        }function AntiRollBarFront(rawValue){
            return 0 + rawValue;
        }function AntiRollBarRear(rawValue){
            return 0 + rawValue;
        }function BrakeBias(rawValue){
            return R(57 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 300 + 100 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 20 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(14 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 55 + rawValue[0];
                case Position.Rear: return 55 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"audi_r8_lms_evo_ii":(()=>{const casters=[8.8,
            9.1,
            9.3,
            9.6,
            9.8,
            10.0,
            10.3,
            10.5,
            10.8,
            11.0,
            11.2,
            11.5,
            11.7,
            11.9,
            12.2,
            12.4,
            12.6,
            12.9,
            13.1,
            13.3,
            13.6,
            13.8,
            14.0,
            14.3,
            14.5,
            14.7,
            15.0,
            15.2,
            15.4,
            15.7,
            15.9,
            16.1,
            16.3,
            16.6,
            16.8];const fronts=[112000, 132000, 153000, 174000, 185000, 195000];const rears=[124000, 144000, 163000, 173000, 183000, 202000];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-4 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-3.5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){
            return R(-0.4 + 0.01 * rawValue[wheel], 2);
        }function AntiRollBarFront(rawValue){
            return 0 + rawValue;
        }function AntiRollBarRear(rawValue){
            return 0 + rawValue;
        }function BrakeBias(rawValue){
            return R(50 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 300 + 100 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 20 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(12 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 54 + rawValue[0];
                case Position.Rear: return 54 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"bentley_continental_gt3_2018":(()=>{const casters=[8.3,
            8.5,
            8.8,
            9.0,
            9.2,
            9.5,
            9.7,
            10.0,
            10.2,
            10.5,
            10.7,
            10.9,
            11.2,
            11.4,
            11.7,
            11.9,
            12.1,
            12.4,
            12.6,
            12.9,
            13.1,
            13.3,
            13.6,
            13.8,
            14.0,
            14.3,
            14.5,
            14.8,
            15.0,
            15.2,
            15.5];const fronts=[115000,
            120000,
            125000,
            130000,
            135000,
            140000,
            145000,
            150000,
            155000,
            160000,
            165000,
            170000,
            175000,
            180000,
            185000];const rears=[95000,
            100000,
            105000,
            110000,
            115000,
            120000,
            125000,
            130000,
            135000,
            140000,
            145000,
            150000,
            155000,
            160000,
            165000,
            170000,
            175000,
            180000,
            185000,
            190000,
            195000];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-4 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-3.5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){

            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-0.4 + 0.01 * rawValue[wheel], 2);
                case Position.Rear: return R(-0.4 + 0.01 * rawValue[wheel], 2);
                default: return -1;
            }

        }function AntiRollBarFront(rawValue){
            return rawValue;
        }function AntiRollBarRear(rawValue){
            return rawValue;
        }function BrakeBias(rawValue){
            return R(57 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 300 + 100 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 20 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(10 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 54 + rawValue[0];
                case Position.Rear: return 54 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"bmw_m4_gt3":(()=>{const casters=[6.1,
            6.3,
            6.5,
            6.7,
            6.9,
            7.1,
            7.3,
            7.5,
            7.7,
            7.9,
            8.1,
            8.3,
            8.5,
            8.7,
            8.9,
            9.1,
            9.3,
            9.5,
            9.7,
            9.9,
            10.1,
            10.3,
            10.4,
            10.6,
            10.8,
            11.0,
            11.2,
            11.4,
            11.6,
            11.8,
            12.0,
            12.2,
            12.4,
            12.6,
            12.8,
            13.0,
            13.2,
            13.4,
            13.6,
            13.7,
            13.9];const fronts=[105000, 120000, 135000, 150000, 165000, 180000];const rears=[90000, 105000, 120000, 135000, 150000, 165000];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-4 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-3.5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){

            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-0.2 + 0.01 * rawValue[wheel], 2);
                case Position.Rear: return R(0.0 + 0.01 * rawValue[wheel], 2);
                default: return -1;
            }

        }function AntiRollBarFront(rawValue){
            return rawValue;
        }function AntiRollBarRear(rawValue){
            return rawValue;
        }function BrakeBias(rawValue){
            return R(48.5 + 0.3 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 200 + 50 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 20 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(10 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 50 + rawValue[0];
                case Position.Rear: return 50 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"ferrari_296_gt3":(()=>{const casters=[
            8.5,
            8.7,
            8.9,
            9.1,
            9.2,
            9.4,
            9.6,
            9.8,
            9.9,
            10.1,
            10.3,
            10.5,
            10.6,
            10.8,
            11.0,
            11.2,
            11.3,
            11.5,
            11.7,
            11.9,
            12.0,
            12.2,
            12.4,
            12.6,
            12.7,
            12.9,
            13.1,
            13.3,
            13.4,
            13.6,
            13.8];const fronts=[163769, 170068, 176367, 182666, 188964, 195263, 201562, 207861, 214160];const rears=[122091, 129273, 136455, 143637, 150818, 158000, 165182, 172364, 179546];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-4 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-3.5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){
            return R(-0.4 + 0.01 * rawValue[wheel], 2);
        }function AntiRollBarFront(rawValue){
            return rawValue;
        }function AntiRollBarRear(rawValue){
            return rawValue;
        }function BrakeBias(rawValue){
            return R(50.0 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return 300 + 100 * rawValue[wheel];
                case Position.Rear: return 400 + 200 * rawValue[wheel];
                default: return -1;
            }
        }function PreloadDifferential(rawValue){
            return 20 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(13 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 50 + rawValue[0];
                case Position.Rear: return 50 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"ferrari_488_gt3_evo":(()=>{const casters=[5.0,
            5.1,
            5.3,
            5.5,
            5.6,
            5.8,
            6.0,
            6.1,
            6.3,
            6.5,
            6.6,
            6.8,
            7.0,
            7.1,
            7.3,
            7.5,
            7.6,
            7.8,
            8.0,
            8.1,
            8.3,
            8.5,
            8.6,
            8.8,
            9.0,
            9.1,
            9.3,
            9.5,
            9.6,
            9.8,
            9.9,
            10.1,
            10.3,
            10.4,
            10.6,
            10.8,
            10.9,
            11.1,
            11.2,
            11.4,
            11.6,
            11.7,
            11.9,
            12.1,
            12.2,
            12.4,
            12.5,
            12.7,
            12.9,
            13.0,
            13.2,
            13.3,
            13.5,
            13.7,
            13.8,
            14.0,
            14.1,
            14.3,
            14.4,
            14.6,
            14.8,
            14.9,
            15.1,
            15.2,
            15.4,
            15.5,
            15.7,
            15.9,
            16.0,
            16.2,
            16.3,
            16.5,
            16.6,
            16.8,
            16.9,
            17.1,
            17.3,
            17.4,
            17.6,
            17.7,
            17.9,
            18.0,
            18.2,
            18.3,
            18.5,
            18.6,
            18.8,
            18.9,
            19.1,
            19.2,
            19.4,
            19.5,
            19.7,
            19.8,
            20.0,
            20.1,
            20.3,
            20.4,
            20.6];const fronts=[94000, 101000, 107000, 113000, 120000, 126000, 138600, 151000, 163800, 176000, 189000];const rears=[106000, 113000, 120000, 127000, 134000, 141000, 155000, 169500, 183600, 198000, 212000];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-4 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-3.5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){
            return R(-0.4 + 0.01 * rawValue[wheel], 2);
        }function AntiRollBarFront(rawValue){
            return rawValue;
        }function AntiRollBarRear(rawValue){
            return rawValue;
        }function BrakeBias(rawValue){
            return R(47.0 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 300 + 100 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 20 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(10 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 55 + rawValue[0];
                case Position.Rear: return 55 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"ford_mustang_gt3":(()=>{const casters=[5.3,
5.5, 5.7, 5.9, 6.1, 6.2, 6.4, 6.6, 6.8, 6.9, 7.1, 7.3, 7.5, 7.6,
7.8, 8.0, 8.2, 8.3, 8.5, 8.7, 8.9, 9.0, 9.2, 9.4, 9.6, 9.7, 9.9, 10.1, 10.3, 10.4, 10.6,
10.8,10.9,11.1,11.3,11.5,11.6,11.8,12.0,12.1,12.3];const fronts=[105000, 120000, 135000, 150000, 165000, 180000];const rears=[90000, 105000, 120000, 135000, 150000, 165000];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-4 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-3.5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){
            return (GetPosition(wheel)==Position.Front?R(-0.2 + 0.01 * rawValue[wheel], 2):(GetPosition(wheel)==Position.Rear?R(-0.1 + 0.01 * rawValue[wheel], 2):0));
        }function AntiRollBarFront(rawValue){
            return rawValue;
        }function AntiRollBarRear(rawValue){
            return rawValue;
        }function BrakeBias(rawValue){
            return R(48.5 + 0.3 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 200 + 50 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 20 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(10 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            return (GetPosition(wheel)==Position.Front?fronts[rawValue[wheel]]:(GetPosition(wheel)==Position.Rear?rears[rawValue[wheel]]:-1));
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 50 + rawValue[0];
                case Position.Rear: return 50 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"honda_nsx_gt3_evo":(()=>{const casters=[7.2, 7.4, 7.6, 7.8, 8.0, 8.2, 8.4, 8.6, 8.8, 8.9, 9.1];const fronts=[73000,
            79080,
            85160,
            91240,
            97320,
            103400,
            109480,
            115560,
            121640,
            127720,
            133800,
            139880,
            145960,
            152040,
            158120,
            164200,
            170280];const rears=[126800,
            134700,
            142600,
            150500,
            158400,
            166300,
            174200,
            182100,
            190000,
            197900,
            205800,
            213700,
            221600,
            229500,
            237400,
            245300,
            253200];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-4 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-3.5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){
            return R(-0.4 + 0.01 * rawValue[wheel], 2);
        }function AntiRollBarFront(rawValue){
            return 1 + rawValue;
        }function AntiRollBarRear(rawValue){
            return 1 + rawValue;
        }function BrakeBias(rawValue){
            return R(44 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 200 + 50 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 20 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(10 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue + 1;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 54 + rawValue[0];
                case Position.Rear: return 54 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"lamborghini_huracan_gt3_evo2":(()=>{const casters=[6.2,
            6.5,
            6.7,
            7.0,
            7.3,
            7.5,
            7.8,
            8.1,
            8.3,
            8.6,
            8.9,
            9.1,
            9.4,
            9.6,
            9.9,
            10.2,
            10.4,
            10.7,
            10.9,
            11.2,
            11.5,
            11.7,
            12.0,
            12.2,
            12.5,
            12.8,
            13.0,
            13.3,
            13.5,
            13.8,
            14.0,
            14.3,
            14.5,
            14.8,
            15.0];const fronts=[121000, 144000, 167000, 190000, 201000, 212000];const rears=[117000, 136000, 154000, 164000, 173000, 191000];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-4 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-3.5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){

            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-0.4 + 0.01 * rawValue[wheel], 2);
                case Position.Rear: return R(-0.4 + 0.01 * rawValue[wheel], 2);
                default: return -1;
            }

        }function AntiRollBarFront(rawValue){
            return rawValue;
        }function AntiRollBarRear(rawValue){
            return rawValue;
        }function BrakeBias(rawValue){
            return R(50 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 300 + 100 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 20 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(10 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 54 + rawValue[0];
                case Position.Rear: return 54 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"lexus_rc_f_gt3":(()=>{const casters=[7.9,
            8.1,
            8.3,
            8.5,
            8.7,
            8.8,
            9.0,
            9.2,
            9.4,
            9.6,
            9.8,
            10.0,
            10.2,
            10.4,
            10.6,
            10.8,
            10.9,
            11.1,
            11.3,
            11.5,
            11.7,
            11.9,
            12.1,
            12.3,
            12.5,
            12.6,
            12.8,
            13.0,
            13.2,
            13.4,
            13.6];const fronts=[96000, 115000, 134000, 154000, 173000, 192000];const rears=[87000, 112000, 136000, 154000, 175000, 210000];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-4 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-3.5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){

            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-0.4 + 0.01 * rawValue[wheel], 2);
                case Position.Rear: return R(-0.4 + 0.01 * rawValue[wheel], 2);
                default: return -1;
            }

        }function AntiRollBarFront(rawValue){
            return rawValue;
        }function AntiRollBarRear(rawValue){
            return rawValue;
        }function BrakeBias(rawValue){
            return R(50 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 300 + 100 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 20 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(11 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue + 1;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 50 + rawValue[0];
                case Position.Rear: return 65 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue + 1;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"mclaren_720s_gt3_evo":(()=>{const casters=[5.3,
            5.6,
            5.8,
            6.0,
            6.3,
            6.5,
            6.8,
            7.0,
            7.3,
            7.5,
            7.8,
            8.0,
            8.2,
            8.5,
            8.7,
            9.0,
            9.2,
            9.4,
            9.7,
            9.9,
            10.2,
            10.4,
            10.7,
            10.9,
            11.1,
            11.4,
            11.6,
            11.8,
            12.1,
            12.3,
            12.6,
            12.8,
            13.0,
            13.3,
            13.5,
            13.7,
            14.0,
            14.2,
            14.4,
            14.7,
            14.9,
            15.1,
            15.4,
            15.6,
            15.8,
            16.0,
            16.3];const fronts=[118000, 134000, 150000, 166000, 182000, 198000, 214000, 230000];const rears=[83000, 97000, 111000, 125000, 139000, 153000, 167000, 181000, 195000, 209000];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-4 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-3.5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-0.48 + 0.01 * rawValue[wheel], 2);
                case Position.Rear: return R(-0.1 + 0.01 * rawValue[wheel], 2);
                default: return -1;
            }
        }function AntiRollBarFront(rawValue){
            return rawValue;
        }function AntiRollBarRear(rawValue){
            return rawValue;
        }function BrakeBias(rawValue){
            return R(47 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 300 + 100 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 20 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(11 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue + 1;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 50 + rawValue[0];
                case Position.Rear: return 64 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"mercedes_amg_gt3_evo":(()=>{const casters=[6.0,
            6.2,
            6.4,
            6.6,
            6.7,
            6.9,
            7.1,
            7.3,
            7.5,
            7.7,
            7.9,
            8.1,
            8.2,
            8.4,
            8.6,
            8.8,
            9.0,
            9.2,
            9.4,
            9.5,
            9.7,
            9.9,
            10.1,
            10.3,
            10.5,
            10.7,
            10.8,
            11.0,
            11.2,
            11.4,
            11.6,
            11.8,
            11.9,
            12.1,
            12.3,
            12.5,
            12.7,
            12.8,
            13.0,
            13.2,
            13.4,
            13.6,
            13.7,
            13.9,
            14.1];const fronts=[130000, 143000, 155000, 171000, 187000, 202000];const rears=[71000, 83000, 95000, 107000, 119000, 131000];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-4 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-3.5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){
            return R(-0.4 + 0.01 * rawValue[wheel], 2);
        }function AntiRollBarFront(rawValue){
            return rawValue;
        }function AntiRollBarRear(rawValue){
            return rawValue;
        }function BrakeBias(rawValue){
            return R(50 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 300 + 100 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 20 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(11 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue + 1;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 42 + rawValue[0];
                case Position.Rear: return 67 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue + 1;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"nissan_gt_r_gt3_2018":(()=>{const casters=[12.5,
            12.6,
            12.8,
            13.0,
            13.2,
            13.4,
            13.6,
            13.8,
            13.9,
            14.1,
            14.3,
            14.5,
            14.7,
            14.9,
            15.0,
            15.2,
            15.4,
            15.6,
            15.8,
            16.0,
            16.1,
            16.3,
            16.5,
            16.7,
            16.9,
            17.0,
            17.2,
            17.4,
            17.6,
            17.8,
            17.9,
            18.1,
            18.3,
            18.5,
            18.6,
            18.8,
            19.0,
            19.2,
            19.3,
            19.5,
            19.7,
        ];const fronts=[136000, 146000, 156000, 166000, 176000, 186000];const rears=[96000, 106000, 116000, 126000, 136000, 146000];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-4 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-3.5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){

            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-0.2 + 0.01 * rawValue[wheel], 2);
                case Position.Rear: return R(0.0 + 0.01 * rawValue[wheel], 2);
                default: return -1;
            }

        }function AntiRollBarFront(rawValue){
            return rawValue;
        }function AntiRollBarRear(rawValue){
            return rawValue;
        }function BrakeBias(rawValue){
            return R(47.5 + 0.3 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 300 + 100 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 20 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(12 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 55 + rawValue[0];
                case Position.Rear: return 55 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"porsche_992_gt3_r":(()=>{const casters=[6.5,
        6.7,
        6.9,
        7.1,
        7.3,
        7.5,
        7.7,
        7.8,
        8.0,
        8.2,
        8.4,
        8.6,
        8.8,
        9.0,
        9.2,
        9.4,
        9.6,
        9.8,
        10.0,
        10.2,
        10.4,
        10.6,
        10.8,
        11.0,
        11.2,
        11.4,
        11.6,
        11.8,
        12.0,
        12.2,
        12.4];const wheelRateFronts=[100500, 110000, 114000, 119000, 127000, 137000, 141500, 146000, 155000, 173500];const wheelRateRears=[137000, 149500, 156000, 162000, 174500, 187000, 193000, 199500, 212000, 237000];function Toe(wheel,rawValue){
            return R(-0.4 + 0.01 * rawValue[wheel], 2);
        }function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-4 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-3.5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function AntiRollBarFront(rawValue){
            return rawValue;
        }function AntiRollBarRear(rawValue){
            return rawValue;
        }function BrakeBias(rawValue){
            return R(43 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 300 + 100 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 20 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(11 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return wheelRateFronts[rawValue[wheel]];
                case Position.Rear: return wheelRateRears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 53 + rawValue[0];
                case Position.Rear: return 55 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Toe,Camber,Caster,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"alpine_a110_gt4":(()=>{const casters=[7.3,
        7.5,
        7.7,
        7.9,
        8.1,
        8.3,
        8.5,
        8.6,
        8.8,
        9.0,
        9.2,
        9.4,
        9.6,
        9.8,
        10.0,
        10.1,
        10.3,
        10.5,
        10.7,
        10.9,
        11.1,
        11.3,
        11.5,
        11.6,
        11.8,
        12.0,
        12.2,
        12.4,
        12.6,
        12.7,
        12.9,
        13.1,
        13.3,
        13.5,
        13.7];const wheelRateFronts=[62500, 72500, 82500, 92500];const wheelRateRears=[73300, 83300, 93300, 103300];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-5 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){
            return R(-0.4 + 0.01 * rawValue[wheel], 2);
        }function AntiRollBarFront(rawValue){
            return 0 + rawValue;
        }function AntiRollBarRear(rawValue){
            return 0 + rawValue;
        }function BrakeBias(rawValue){
            return R(45 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 300 + 100 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 10 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(12 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return wheelRateFronts[rawValue[wheel]];
                case Position.Rear: return wheelRateRears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 95 + rawValue[0];
                case Position.Rear: return 85 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"amr_v8_vantage_gt4":(()=>{const casters=[
            10.7,
            10.9,
            11.1,
            11.3,
            11.5,
            11.6,
            11.8,
            12.0,
            12.2,
            12.4,
            12.5,
            12.7,
            12.9,
            13.1,
            13.3,
            13.4,
            13.6,
            13.8,
            14.0,
            14.2,
            14.3,
            14.5,
            14.7,
            14.9,
            15.0,
            15.2,
            15.4,
            15.6,
            15.7,
            15.9,
            16.1
        ];const fronts=[80000, 90000, 100000, 110000];const rears=[70000, 75000, 80000];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-4 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-4 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){
            return R(-0.4 + 0.01 * rawValue[wheel], 2);
        }function AntiRollBarFront(rawValue){
            return 0 + rawValue;
        }function AntiRollBarRear(rawValue){
            return 0 + rawValue;
        }function BrakeBias(rawValue){
            return R(45 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 300 + 100 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 10 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(14 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue + 1;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 93 + rawValue[0];
                case Position.Rear: return 97 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"audi_r8_gt4":(()=>{const casters=[
            6.6,
            6.8,
            7.0,
            7.2,
            7.4,
            7.6,
            7.8,
            8.0,
            8.2,
            8.4,
            8.6,
            8.8,
            9.0,
            9.2,
            9.4,
            9.6,
            9.8,
            10.0,
            10.2,
            10.4,
            10.6,
            10.8,
            11.0,
            11.2,
            11.4,
            11.6,
            11.8,
            12.0,
            12.2,
            12.3,
            12.7,
            12.9,
            13.1,
            13.3
        ];const fronts=[142000, 160000];const rears=[146000, 163000];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-4.5 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-3.5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){
            return R(-0.4 + 0.01 * rawValue[wheel], 2);
        }function AntiRollBarFront(rawValue){
            return 0 + rawValue;
        }function AntiRollBarRear(rawValue){
            return 0 + rawValue;
        }function BrakeBias(rawValue){
            return R(50 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 300 + 100 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 10 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(14 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 105 + rawValue[0];
                case Position.Rear: return 112 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }function BumpFast(rawValue,wheel){
            return rawValue[wheel];
        }function BumpSlow(rawValue,wheel){
            return rawValue[wheel] + 1;
        }function ReboundFast(rawValue,wheel){
            return rawValue[wheel];
        }function ReboundSlow(rawValue,wheel){
            return rawValue[wheel] + 1;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter,BumpFast,BumpSlow,ReboundFast,ReboundSlow}})(),
"bmw_m4_gt4":(()=>{const casters=[
            8.4
        ];const fronts=[165888, 184320, 202752];const rears=[103335, 117113, 130891];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-4.5 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-3.5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-0.2 + 0.01 * rawValue[wheel], 2);
                case Position.Rear: return R(0.0 + 0.01 * rawValue[wheel], 2);
                default: return -1;
            }
        }function AntiRollBarFront(rawValue){
            return 0 + rawValue;
        }function AntiRollBarRear(rawValue){
            return 0 + rawValue;
        }function BrakeBias(rawValue){
            return R(49 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 300 + 100 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 10 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(10 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue + 1;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 70 + rawValue[0];
                case Position.Rear: return 65 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"chevrolet_camaro_gt4r":(()=>{const casters=[
            7.1
        ];const fronts=[165888, 184320, 202752];const rears=[90000, 102000, 114000];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-5.0 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-3.5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-0.2 + 0.01 * rawValue[wheel], 2);
                case Position.Rear: return R(0.0 + 0.01 * rawValue[wheel], 2);
                default: return -1;
            }
        }function AntiRollBarFront(rawValue){
            return 0 + rawValue;
        }function AntiRollBarRear(rawValue){
            return 0 + rawValue;
        }function BrakeBias(rawValue){
            return R(47 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 300 + 100 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 20 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(10 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue + 1;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 115 + rawValue[0];
                case Position.Rear: return 123 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"ginetta_g55_gt4":(()=>{const casters=[
            3.7,
            3.9,
            4.2,
            4.5,
            4.7,
            5.0,
            5.3,
            5.6,
            5.8,
            6.1,
            6.4,
            6.6,
            6.9,
            7.2,
            7.4,
            7.7,
            7.9,
            8.2,
            8.5,
            8.7,
            9.0,
            9.3,
            9.5,
            9.8,
            10.1,
            10.3,
            10.6,
            10.8,
            11.1,
            11.4,
            11.6,
            11.9,
            12.1,
            12.4,
            12.7,
            12.9,
            13.2,
            13.4,
            13.7,
            13.9,
            14.2
        ];const fronts=[80000, 90000, 100000, 110000, 120000];const rears=[60000, 70000, 80000, 90000, 100000];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-4.0 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-3.5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){
            return R(-0.4 + 0.01 * rawValue[wheel], 2);
        }function AntiRollBarFront(rawValue){
            return 0 + rawValue;
        }function AntiRollBarRear(rawValue){
            return 0 + rawValue;
        }function BrakeBias(rawValue){
            return R(46 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 300 + 100 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 20 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(11 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 75 + rawValue[0];
                case Position.Rear: return 76 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"mclaren_570s_gt4":(()=>{const casters=[
            5.3,
            5.6,
            5.8,
            6.0,
            6.3,
            6.5,
            6.8,
            7.0,
            7.3,
            7.5,
            7.8,
            8.0,
            8.2,
            8.5,
            8.7,
            9.0,
            9.2,
            9.4,
            9.7,
            9.9,
            10.2
        ];const fronts=[140000, 175000];const rears=[162850, 175520];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-5.0 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-5.0 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){
            return R(-0.4 + 0.01 * rawValue[wheel], 2);
        }function AntiRollBarFront(rawValue){
            return 0 + rawValue;
        }function AntiRollBarRear(rawValue){
            return 0 + rawValue;
        }function BrakeBias(rawValue){
            return R(60 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 300 + 100 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 0 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(11 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue + 1;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 100 + rawValue[0];
                case Position.Rear: return 100 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"mercedes_amg_gt4":(()=>{const casters=[
            9.2,
            9.4,
            9.5,
            9.7,
            9.9,
            10.1,
            10.3,
            10.5,
            10.7,
            10.8,
            11.0,
            11.2,
            11.4,
            11.6,
            11.8,
            11.9,
            12.1,
            12.3,
            12.5,
            12.7,
            12.8,
            13.0,
            13.2,
            13.4,
            13.6,
            13.7,
            13.9,
            14.1,
            14.3,
            14.5,
            14.6,
            14.8,
            15.0,
            15.2,
            15.4,
            15.5,
            15.7,
            15.9,
            16.1,
            16.2,
            16.4
        ];const fronts=[78000, 88000, 104000];const rears=[66000];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-4.5 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-3.5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-0.2 + 0.01 * rawValue[wheel], 2);
                case Position.Rear: return R(0.0 + 0.01 * rawValue[wheel], 2);
                default: return -1;
            }
        }function AntiRollBarFront(rawValue){
            return 0 + rawValue;
        }function AntiRollBarRear(rawValue){
            return 0 + rawValue;
        }function BrakeBias(rawValue){
            return R(51 + 0.3 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 300 + 100 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 10 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(10 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue + 1;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 103 + rawValue[0];
                case Position.Rear: return 101 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"porsche_718_cayman_gt4_mr":(()=>{const casters=[
            7.3,
            7.4,
            7.5,
            7.6,
            7.7,
            7.8,
            7.9,
            8.0,
            8.1,
            8.2,
            8.3,
            8.4,
            8.5,
            8.6,
            8.7,
            8.8,
            8.9,
            9.0,
            9.2,
            9.3,
            9.4,
            9.5,
            9.6,
            9.7,
            9.8,
            9.9,
            10.0,
            10.1,
            10.2
        ];const fronts=[99000, 108000, 116000, 124000];const rears=[91000, 99000, 108000, 116000, 124000];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-5.0 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-5.0 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){
            return R(-0.4 + 0.01 * rawValue[wheel], 2);
        }function AntiRollBarFront(rawValue){
            return 0 + rawValue;
        }function AntiRollBarRear(rawValue){
            return 0 + rawValue;
        }function BrakeBias(rawValue){
            return R(45 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 300 + 100 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 10 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(15 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 96 + rawValue[0];
                case Position.Rear: return 84 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"porsche_992_gt3_cup":(()=>{const casters=[14.8];const fronts=[1];const rears=[1];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-5 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-4.4 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){

            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-0.4 + 0.01 * rawValue[wheel], 2);
                case Position.Rear: return R(-0.4 + 0.01 * rawValue[wheel], 2);
                default: return -1;
            }

        }function AntiRollBarFront(rawValue){
            return rawValue;
        }function AntiRollBarRear(rawValue){
            return rawValue;
        }function BrakeBias(rawValue){
            return R(50 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel] + 1;
        }function BumpstopRate(rawValue,wheel){
            return 1 + 0 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 0 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(11 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue + 1;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 72 + rawValue[0];
                case Position.Rear: return 106 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }function BumpFast(rawValue,wheel){
            return rawValue[wheel] + 1;
        }function BumpSlow(rawValue,wheel){
            return rawValue[wheel] + 1;
        }function ReboundFast(rawValue,wheel){
            return rawValue[wheel] + 1;
        }function ReboundSlow(rawValue,wheel){
            return rawValue[wheel] + 1;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter,BumpFast,BumpSlow,ReboundFast,ReboundSlow}})(),
};
const PBASE={"amr_v8_vantage_gt3": 20.3, "audi_r8_lms_evo_ii": 20.3, "bentley_continental_gt3_2018": 20.3, "bmw_m4_gt3": 20.3, "ferrari_296_gt3": 20.3, "ferrari_488_gt3_evo": 20.3, "ford_mustang_gt3": 20.3, "honda_nsx_gt3_evo": 20.3, "lamborghini_huracan_gt3_evo2": 20.3, "lexus_rc_f_gt3": 20.3, "mclaren_720s_gt3_evo": 20.3, "mercedes_amg_gt3_evo": 20.3, "nissan_gt_r_gt3_2018": 20.3, "porsche_992_gt3_r": 20.3, "alpine_a110_gt4": 17.0, "amr_v8_vantage_gt4": 17.0, "audi_r8_gt4": 17.0, "bmw_m4_gt4": 17.0, "chevrolet_camaro_gt4r": 17.0, "ginetta_g55_gt4": 17.0, "mclaren_570s_gt4": 17.0, "mercedes_amg_gt4": 17.0, "porsche_718_cayman_gt4_mr": 17.0, "porsche_992_gt3_cup": 20.3};

window.CONV=CONV;
window.PBASE=PBASE;
})();

            13.1,
            13.3,
            13.4,
            13.6,
            13.8,
            14.0,
            14.2,
            14.3,
            14.5,
            14.7,
            14.9,
            15.0,
            15.2,
            15.4,
            15.6,
            15.7,
            15.9,
            16.1
        ];const wheelRateFronts=[115000, 125000, 135000, 145000, 155000, 165000, 175000, 185000];const wheelRateRears=[105000, 115000, 125000, 135000, 145000, 155000, 165000, 175000, 185000, 195000];const fronts=[115000, 125000, 135000, 145000, 155000, 165000, 175000, 185000];const rears=[105000, 115000, 125000, 135000, 145000, 155000, 165000, 175000, 185000, 195000];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-4 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-3.5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){
            return R(-0.4 + 0.01 * rawValue[wheel], 2);
        }function AntiRollBarFront(rawValue){
            return 0 + rawValue;
        }function AntiRollBarRear(rawValue){
            return 0 + rawValue;
        }function BrakeBias(rawValue){
            return R(57 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 300 + 100 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 20 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(14 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 55 + rawValue[0];
                case Position.Rear: return 55 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"audi_r8_lms_evo_ii":(()=>{const casters=[8.8,
            9.1,
            9.3,
            9.6,
            9.8,
            10.0,
            10.3,
            10.5,
            10.8,
            11.0,
            11.2,
            11.5,
            11.7,
            11.9,
            12.2,
            12.4,
            12.6,
            12.9,
            13.1,
            13.3,
            13.6,
            13.8,
            14.0,
            14.3,
            14.5,
            14.7,
            15.0,
            15.2,
            15.4,
            15.7,
            15.9,
            16.1,
            16.3,
            16.6,
            16.8];const fronts=[112000, 132000, 153000, 174000, 185000, 195000];const rears=[124000, 144000, 163000, 173000, 183000, 202000];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-4 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-3.5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){
            return R(-0.4 + 0.01 * rawValue[wheel], 2);
        }function AntiRollBarFront(rawValue){
            return 0 + rawValue;
        }function AntiRollBarRear(rawValue){
            return 0 + rawValue;
        }function BrakeBias(rawValue){
            return R(50 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 300 + 100 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 20 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(12 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 54 + rawValue[0];
                case Position.Rear: return 54 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"bentley_continental_gt3_2018":(()=>{const casters=[8.3,
            8.5,
            8.8,
            9.0,
            9.2,
            9.5,
            9.7,
            10.0,
            10.2,
            10.5,
            10.7,
            10.9,
            11.2,
            11.4,
            11.7,
            11.9,
            12.1,
            12.4,
            12.6,
            12.9,
            13.1,
            13.3,
            13.6,
            13.8,
            14.0,
            14.3,
            14.5,
            14.8,
            15.0,
            15.2,
            15.5];const fronts=[115000,
            120000,
            125000,
            130000,
            135000,
            140000,
            145000,
            150000,
            155000,
            160000,
            165000,
            170000,
            175000,
            180000,
            185000];const rears=[95000,
            100000,
            105000,
            110000,
            115000,
            120000,
            125000,
            130000,
            135000,
            140000,
            145000,
            150000,
            155000,
            160000,
            165000,
            170000,
            175000,
            180000,
            185000,
            190000,
            195000];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-4 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-3.5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){

            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-0.4 + 0.01 * rawValue[wheel], 2);
                case Position.Rear: return R(-0.4 + 0.01 * rawValue[wheel], 2);
                default: return -1;
            }

        }function AntiRollBarFront(rawValue){
            return rawValue;
        }function AntiRollBarRear(rawValue){
            return rawValue;
        }function BrakeBias(rawValue){
            return R(57 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 300 + 100 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 20 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(10 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 54 + rawValue[0];
                case Position.Rear: return 54 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"bmw_m4_gt3":(()=>{const casters=[6.1,
            6.3,
            6.5,
            6.7,
            6.9,
            7.1,
            7.3,
            7.5,
            7.7,
            7.9,
            8.1,
            8.3,
            8.5,
            8.7,
            8.9,
            9.1,
            9.3,
            9.5,
            9.7,
            9.9,
            10.1,
            10.3,
            10.4,
            10.6,
            10.8,
            11.0,
            11.2,
            11.4,
            11.6,
            11.8,
            12.0,
            12.2,
            12.4,
            12.6,
            12.8,
            13.0,
            13.2,
            13.4,
            13.6,
            13.7,
            13.9];const fronts=[105000, 120000, 135000, 150000, 165000, 180000];const rears=[90000, 105000, 120000, 135000, 150000, 165000];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-4 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-3.5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){

            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-0.2 + 0.01 * rawValue[wheel], 2);
                case Position.Rear: return R(0.0 + 0.01 * rawValue[wheel], 2);
                default: return -1;
            }

        }function AntiRollBarFront(rawValue){
            return rawValue;
        }function AntiRollBarRear(rawValue){
            return rawValue;
        }function BrakeBias(rawValue){
            return R(48.5 + 0.3 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 200 + 50 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 20 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(10 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 50 + rawValue[0];
                case Position.Rear: return 50 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"ferrari_296_gt3":(()=>{const casters=[
            8.5,
            8.7,
            8.9,
            9.1,
            9.2,
            9.4,
            9.6,
            9.8,
            9.9,
            10.1,
            10.3,
            10.5,
            10.6,
            10.8,
            11.0,
            11.2,
            11.3,
            11.5,
            11.7,
            11.9,
            12.0,
            12.2,
            12.4,
            12.6,
            12.7,
            12.9,
            13.1,
            13.3,
            13.4,
            13.6,
            13.8];const fronts=[163769, 170068, 176367, 182666, 188964, 195263, 201562, 207861, 214160];const rears=[122091, 129273, 136455, 143637, 150818, 158000, 165182, 172364, 179546];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-4 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-3.5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){
            return R(-0.4 + 0.01 * rawValue[wheel], 2);
        }function AntiRollBarFront(rawValue){
            return rawValue;
        }function AntiRollBarRear(rawValue){
            return rawValue;
        }function BrakeBias(rawValue){
            return R(50.0 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return 300 + 100 * rawValue[wheel];
                case Position.Rear: return 400 + 200 * rawValue[wheel];
                default: return -1;
            }
        }function PreloadDifferential(rawValue){
            return 20 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(13 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 50 + rawValue[0];
                case Position.Rear: return 50 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"ferrari_488_gt3_evo":(()=>{const casters=[5.0,
            5.1,
            5.3,
            5.5,
            5.6,
            5.8,
            6.0,
            6.1,
            6.3,
            6.5,
            6.6,
            6.8,
            7.0,
            7.1,
            7.3,
            7.5,
            7.6,
            7.8,
            8.0,
            8.1,
            8.3,
            8.5,
            8.6,
            8.8,
            9.0,
            9.1,
            9.3,
            9.5,
            9.6,
            9.8,
            9.9,
            10.1,
            10.3,
            10.4,
            10.6,
            10.8,
            10.9,
            11.1,
            11.2,
            11.4,
            11.6,
            11.7,
            11.9,
            12.1,
            12.2,
            12.4,
            12.5,
            12.7,
            12.9,
            13.0,
            13.2,
            13.3,
            13.5,
            13.7,
            13.8,
            14.0,
            14.1,
            14.3,
            14.4,
            14.6,
            14.8,
            14.9,
            15.1,
            15.2,
            15.4,
            15.5,
            15.7,
            15.9,
            16.0,
            16.2,
            16.3,
            16.5,
            16.6,
            16.8,
            16.9,
            17.1,
            17.3,
            17.4,
            17.6,
            17.7,
            17.9,
            18.0,
            18.2,
            18.3,
            18.5,
            18.6,
            18.8,
            18.9,
            19.1,
            19.2,
            19.4,
            19.5,
            19.7,
            19.8,
            20.0,
            20.1,
            20.3,
            20.4,
            20.6];const fronts=[94000, 101000, 107000, 113000, 120000, 126000, 138600, 151000, 163800, 176000, 189000];const rears=[106000, 113000, 120000, 127000, 134000, 141000, 155000, 169500, 183600, 198000, 212000];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-4 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-3.5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){
            return R(-0.4 + 0.01 * rawValue[wheel], 2);
        }function AntiRollBarFront(rawValue){
            return rawValue;
        }function AntiRollBarRear(rawValue){
            return rawValue;
        }function BrakeBias(rawValue){
            return R(47.0 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 300 + 100 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 20 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(10 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 55 + rawValue[0];
                case Position.Rear: return 55 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"ford_mustang_gt3":(()=>{const casters=[5.3,
5.5, 5.7, 5.9, 6.1, 6.2, 6.4, 6.6, 6.8, 6.9, 7.1, 7.3, 7.5, 7.6,
7.8, 8.0, 8.2, 8.3, 8.5, 8.7, 8.9, 9.0, 9.2, 9.4, 9.6, 9.7, 9.9, 10.1, 10.3, 10.4, 10.6,
10.8,10.9,11.1,11.3,11.5,11.6,11.8,12.0,12.1,12.3];const fronts=[105000, 120000, 135000, 150000, 165000, 180000];const rears=[90000, 105000, 120000, 135000, 150000, 165000];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-4 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-3.5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){
            return (GetPosition(wheel)==Position.Front?R(-0.2 + 0.01 * rawValue[wheel], 2):(GetPosition(wheel)==Position.Rear?R(-0.1 + 0.01 * rawValue[wheel], 2):0));
        }function AntiRollBarFront(rawValue){
            return rawValue;
        }function AntiRollBarRear(rawValue){
            return rawValue;
        }function BrakeBias(rawValue){
            return R(48.5 + 0.3 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 200 + 50 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 20 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(10 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            return (GetPosition(wheel)==Position.Front?fronts[rawValue[wheel]]:(GetPosition(wheel)==Position.Rear?rears[rawValue[wheel]]:-1));
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 50 + rawValue[0];
                case Position.Rear: return 50 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"honda_nsx_gt3_evo":(()=>{const casters=[7.2, 7.4, 7.6, 7.8, 8.0, 8.2, 8.4, 8.6, 8.8, 8.9, 9.1];const fronts=[73000,
            79080,
            85160,
            91240,
            97320,
            103400,
            109480,
            115560,
            121640,
            127720,
            133800,
            139880,
            145960,
            152040,
            158120,
            164200,
            170280];const rears=[126800,
            134700,
            142600,
            150500,
            158400,
            166300,
            174200,
            182100,
            190000,
            197900,
            205800,
            213700,
            221600,
            229500,
            237400,
            245300,
            253200];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-4 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-3.5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){
            return R(-0.4 + 0.01 * rawValue[wheel], 2);
        }function AntiRollBarFront(rawValue){
            return 1 + rawValue;
        }function AntiRollBarRear(rawValue){
            return 1 + rawValue;
        }function BrakeBias(rawValue){
            return R(44 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 200 + 50 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 20 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(10 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue + 1;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 54 + rawValue[0];
                case Position.Rear: return 54 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"lamborghini_huracan_gt3_evo2":(()=>{const casters=[6.2,
            6.5,
            6.7,
            7.0,
            7.3,
            7.5,
            7.8,
            8.1,
            8.3,
            8.6,
            8.9,
            9.1,
            9.4,
            9.6,
            9.9,
            10.2,
            10.4,
            10.7,
            10.9,
            11.2,
            11.5,
            11.7,
            12.0,
            12.2,
            12.5,
            12.8,
            13.0,
            13.3,
            13.5,
            13.8,
            14.0,
            14.3,
            14.5,
            14.8,
            15.0];const fronts=[121000, 144000, 167000, 190000, 201000, 212000];const rears=[117000, 136000, 154000, 164000, 173000, 191000];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-4 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-3.5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){

            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-0.4 + 0.01 * rawValue[wheel], 2);
                case Position.Rear: return R(-0.4 + 0.01 * rawValue[wheel], 2);
                default: return -1;
            }

        }function AntiRollBarFront(rawValue){
            return rawValue;
        }function AntiRollBarRear(rawValue){
            return rawValue;
        }function BrakeBias(rawValue){
            return R(50 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 300 + 100 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 20 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(10 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 54 + rawValue[0];
                case Position.Rear: return 54 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"lexus_rc_f_gt3":(()=>{const casters=[7.9,
            8.1,
            8.3,
            8.5,
            8.7,
            8.8,
            9.0,
            9.2,
            9.4,
            9.6,
            9.8,
            10.0,
            10.2,
            10.4,
            10.6,
            10.8,
            10.9,
            11.1,
            11.3,
            11.5,
            11.7,
            11.9,
            12.1,
            12.3,
            12.5,
            12.6,
            12.8,
            13.0,
            13.2,
            13.4,
            13.6];const fronts=[96000, 115000, 134000, 154000, 173000, 192000];const rears=[87000, 112000, 136000, 154000, 175000, 210000];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-4 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-3.5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){

            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-0.4 + 0.01 * rawValue[wheel], 2);
                case Position.Rear: return R(-0.4 + 0.01 * rawValue[wheel], 2);
                default: return -1;
            }

        }function AntiRollBarFront(rawValue){
            return rawValue;
        }function AntiRollBarRear(rawValue){
            return rawValue;
        }function BrakeBias(rawValue){
            return R(50 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 300 + 100 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 20 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(11 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue + 1;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 50 + rawValue[0];
                case Position.Rear: return 65 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue + 1;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"mclaren_720s_gt3_evo":(()=>{const casters=[5.3,
            5.6,
            5.8,
            6.0,
            6.3,
            6.5,
            6.8,
            7.0,
            7.3,
            7.5,
            7.8,
            8.0,
            8.2,
            8.5,
            8.7,
            9.0,
            9.2,
            9.4,
            9.7,
            9.9,
            10.2,
            10.4,
            10.7,
            10.9,
            11.1,
            11.4,
            11.6,
            11.8,
            12.1,
            12.3,
            12.6,
            12.8,
            13.0,
            13.3,
            13.5,
            13.7,
            14.0,
            14.2,
            14.4,
            14.7,
            14.9,
            15.1,
            15.4,
            15.6,
            15.8,
            16.0,
            16.3];const fronts=[118000, 134000, 150000, 166000, 182000, 198000, 214000, 230000];const rears=[83000, 97000, 111000, 125000, 139000, 153000, 167000, 181000, 195000, 209000];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-4 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-3.5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-0.48 + 0.01 * rawValue[wheel], 2);
                case Position.Rear: return R(-0.1 + 0.01 * rawValue[wheel], 2);
                default: return -1;
            }
        }function AntiRollBarFront(rawValue){
            return rawValue;
        }function AntiRollBarRear(rawValue){
            return rawValue;
        }function BrakeBias(rawValue){
            return R(47 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 300 + 100 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 20 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(11 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue + 1;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 50 + rawValue[0];
                case Position.Rear: return 64 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"mercedes_amg_gt3_evo":(()=>{const casters=[6.0,
            6.2,
            6.4,
            6.6,
            6.7,
            6.9,
            7.1,
            7.3,
            7.5,
            7.7,
            7.9,
            8.1,
            8.2,
            8.4,
            8.6,
            8.8,
            9.0,
            9.2,
            9.4,
            9.5,
            9.7,
            9.9,
            10.1,
            10.3,
            10.5,
            10.7,
            10.8,
            11.0,
            11.2,
            11.4,
            11.6,
            11.8,
            11.9,
            12.1,
            12.3,
            12.5,
            12.7,
            12.8,
            13.0,
            13.2,
            13.4,
            13.6,
            13.7,
            13.9,
            14.1];const fronts=[130000, 143000, 155000, 171000, 187000, 202000];const rears=[71000, 83000, 95000, 107000, 119000, 131000];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-4 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-3.5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){
            return R(-0.4 + 0.01 * rawValue[wheel], 2);
        }function AntiRollBarFront(rawValue){
            return rawValue;
        }function AntiRollBarRear(rawValue){
            return rawValue;
        }function BrakeBias(rawValue){
            return R(50 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 300 + 100 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 20 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(11 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue + 1;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 42 + rawValue[0];
                case Position.Rear: return 67 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue + 1;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"nissan_gt_r_gt3_2018":(()=>{const casters=[12.5,
            12.6,
            12.8,
            13.0,
            13.2,
            13.4,
            13.6,
            13.8,
            13.9,
            14.1,
            14.3,
            14.5,
            14.7,
            14.9,
            15.0,
            15.2,
            15.4,
            15.6,
            15.8,
            16.0,
            16.1,
            16.3,
            16.5,
            16.7,
            16.9,
            17.0,
            17.2,
            17.4,
            17.6,
            17.8,
            17.9,
            18.1,
            18.3,
            18.5,
            18.6,
            18.8,
            19.0,
            19.2,
            19.3,
            19.5,
            19.7,
        ];const fronts=[136000, 146000, 156000, 166000, 176000, 186000];const rears=[96000, 106000, 116000, 126000, 136000, 146000];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-4 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-3.5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){

            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-0.2 + 0.01 * rawValue[wheel], 2);
                case Position.Rear: return R(0.0 + 0.01 * rawValue[wheel], 2);
                default: return -1;
            }

        }function AntiRollBarFront(rawValue){
            return rawValue;
        }function AntiRollBarRear(rawValue){
            return rawValue;
        }function BrakeBias(rawValue){
            return R(47.5 + 0.3 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 300 + 100 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 20 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(12 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 55 + rawValue[0];
                case Position.Rear: return 55 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"porsche_992_gt3_r":(()=>{const casters=[6.5,
        6.7,
        6.9,
        7.1,
        7.3,
        7.5,
        7.7,
        7.8,
        8.0,
        8.2,
        8.4,
        8.6,
        8.8,
        9.0,
        9.2,
        9.4,
        9.6,
        9.8,
        10.0,
        10.2,
        10.4,
        10.6,
        10.8,
        11.0,
        11.2,
        11.4,
        11.6,
        11.8,
        12.0,
        12.2,
        12.4];const wheelRateFronts=[100500, 110000, 114000, 119000, 127000, 137000, 141500, 146000, 155000, 173500];const wheelRateRears=[137000, 149500, 156000, 162000, 174500, 187000, 193000, 199500, 212000, 237000];function Toe(wheel,rawValue){
            return R(-0.4 + 0.01 * rawValue[wheel], 2);
        }function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-4 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-3.5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function AntiRollBarFront(rawValue){
            return rawValue;
        }function AntiRollBarRear(rawValue){
            return rawValue;
        }function BrakeBias(rawValue){
            return R(43 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 300 + 100 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 20 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(11 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return wheelRateFronts[rawValue[wheel]];
                case Position.Rear: return wheelRateRears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 53 + rawValue[0];
                case Position.Rear: return 55 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Toe,Camber,Caster,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"alpine_a110_gt4":(()=>{const casters=[7.3,
        7.5,
        7.7,
        7.9,
        8.1,
        8.3,
        8.5,
        8.6,
        8.8,
        9.0,
        9.2,
        9.4,
        9.6,
        9.8,
        10.0,
        10.1,
        10.3,
        10.5,
        10.7,
        10.9,
        11.1,
        11.3,
        11.5,
        11.6,
        11.8,
        12.0,
        12.2,
        12.4,
        12.6,
        12.7,
        12.9,
        13.1,
        13.3,
        13.5,
        13.7];const wheelRateFronts=[62500, 72500, 82500, 92500];const wheelRateRears=[73300, 83300, 93300, 103300];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-5 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){
            return R(-0.4 + 0.01 * rawValue[wheel], 2);
        }function AntiRollBarFront(rawValue){
            return 0 + rawValue;
        }function AntiRollBarRear(rawValue){
            return 0 + rawValue;
        }function BrakeBias(rawValue){
            return R(45 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 300 + 100 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 10 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(12 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return wheelRateFronts[rawValue[wheel]];
                case Position.Rear: return wheelRateRears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 95 + rawValue[0];
                case Position.Rear: return 85 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"amr_v8_vantage_gt4":(()=>{const casters=[
            10.7,
            10.9,
            11.1,
            11.3,
            11.5,
            11.6,
            11.8,
            12.0,
            12.2,
            12.4,
            12.5,
            12.7,
            12.9,
            13.1,
            13.3,
            13.4,
            13.6,
            13.8,
            14.0,
            14.2,
            14.3,
            14.5,
            14.7,
            14.9,
            15.0,
            15.2,
            15.4,
            15.6,
            15.7,
            15.9,
            16.1
        ];const fronts=[80000, 90000, 100000, 110000];const rears=[70000, 75000, 80000];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-4 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-4 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){
            return R(-0.4 + 0.01 * rawValue[wheel], 2);
        }function AntiRollBarFront(rawValue){
            return 0 + rawValue;
        }function AntiRollBarRear(rawValue){
            return 0 + rawValue;
        }function BrakeBias(rawValue){
            return R(45 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 300 + 100 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 10 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(14 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue + 1;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 93 + rawValue[0];
                case Position.Rear: return 97 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"audi_r8_gt4":(()=>{const casters=[
            6.6,
            6.8,
            7.0,
            7.2,
            7.4,
            7.6,
            7.8,
            8.0,
            8.2,
            8.4,
            8.6,
            8.8,
            9.0,
            9.2,
            9.4,
            9.6,
            9.8,
            10.0,
            10.2,
            10.4,
            10.6,
            10.8,
            11.0,
            11.2,
            11.4,
            11.6,
            11.8,
            12.0,
            12.2,
            12.3,
            12.7,
            12.9,
            13.1,
            13.3
        ];const fronts=[142000, 160000];const rears=[146000, 163000];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-4.5 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-3.5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){
            return R(-0.4 + 0.01 * rawValue[wheel], 2);
        }function AntiRollBarFront(rawValue){
            return 0 + rawValue;
        }function AntiRollBarRear(rawValue){
            return 0 + rawValue;
        }function BrakeBias(rawValue){
            return R(50 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 300 + 100 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 10 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(14 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 105 + rawValue[0];
                case Position.Rear: return 112 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }function BumpFast(rawValue,wheel){
            return rawValue[wheel];
        }function BumpSlow(rawValue,wheel){
            return rawValue[wheel] + 1;
        }function ReboundFast(rawValue,wheel){
            return rawValue[wheel];
        }function ReboundSlow(rawValue,wheel){
            return rawValue[wheel] + 1;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter,BumpFast,BumpSlow,ReboundFast,ReboundSlow}})(),
"bmw_m4_gt4":(()=>{const casters=[
            8.4
        ];const fronts=[165888, 184320, 202752];const rears=[103335, 117113, 130891];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-4.5 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-3.5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-0.2 + 0.01 * rawValue[wheel], 2);
                case Position.Rear: return R(0.0 + 0.01 * rawValue[wheel], 2);
                default: return -1;
            }
        }function AntiRollBarFront(rawValue){
            return 0 + rawValue;
        }function AntiRollBarRear(rawValue){
            return 0 + rawValue;
        }function BrakeBias(rawValue){
            return R(49 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 300 + 100 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 10 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(10 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue + 1;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 70 + rawValue[0];
                case Position.Rear: return 65 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"chevrolet_camaro_gt4r":(()=>{const casters=[
            7.1
        ];const fronts=[165888, 184320, 202752];const rears=[90000, 102000, 114000];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-5.0 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-3.5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-0.2 + 0.01 * rawValue[wheel], 2);
                case Position.Rear: return R(0.0 + 0.01 * rawValue[wheel], 2);
                default: return -1;
            }
        }function AntiRollBarFront(rawValue){
            return 0 + rawValue;
        }function AntiRollBarRear(rawValue){
            return 0 + rawValue;
        }function BrakeBias(rawValue){
            return R(47 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 300 + 100 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 20 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(10 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue + 1;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 115 + rawValue[0];
                case Position.Rear: return 123 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"ginetta_g55_gt4":(()=>{const casters=[
            3.7,
            3.9,
            4.2,
            4.5,
            4.7,
            5.0,
            5.3,
            5.6,
            5.8,
            6.1,
            6.4,
            6.6,
            6.9,
            7.2,
            7.4,
            7.7,
            7.9,
            8.2,
            8.5,
            8.7,
            9.0,
            9.3,
            9.5,
            9.8,
            10.1,
            10.3,
            10.6,
            10.8,
            11.1,
            11.4,
            11.6,
            11.9,
            12.1,
            12.4,
            12.7,
            12.9,
            13.2,
            13.4,
            13.7,
            13.9,
            14.2
        ];const fronts=[80000, 90000, 100000, 110000, 120000];const rears=[60000, 70000, 80000, 90000, 100000];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-4.0 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-3.5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){
            return R(-0.4 + 0.01 * rawValue[wheel], 2);
        }function AntiRollBarFront(rawValue){
            return 0 + rawValue;
        }function AntiRollBarRear(rawValue){
            return 0 + rawValue;
        }function BrakeBias(rawValue){
            return R(46 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 300 + 100 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 20 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(11 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 75 + rawValue[0];
                case Position.Rear: return 76 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"mclaren_570s_gt4":(()=>{const casters=[
            5.3,
            5.6,
            5.8,
            6.0,
            6.3,
            6.5,
            6.8,
            7.0,
            7.3,
            7.5,
            7.8,
            8.0,
            8.2,
            8.5,
            8.7,
            9.0,
            9.2,
            9.4,
            9.7,
            9.9,
            10.2
        ];const fronts=[140000, 175000];const rears=[162850, 175520];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-5.0 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-5.0 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){
            return R(-0.4 + 0.01 * rawValue[wheel], 2);
        }function AntiRollBarFront(rawValue){
            return 0 + rawValue;
        }function AntiRollBarRear(rawValue){
            return 0 + rawValue;
        }function BrakeBias(rawValue){
            return R(60 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 300 + 100 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 0 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(11 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue + 1;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 100 + rawValue[0];
                case Position.Rear: return 100 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"mercedes_amg_gt4":(()=>{const casters=[
            9.2,
            9.4,
            9.5,
            9.7,
            9.9,
            10.1,
            10.3,
            10.5,
            10.7,
            10.8,
            11.0,
            11.2,
            11.4,
            11.6,
            11.8,
            11.9,
            12.1,
            12.3,
            12.5,
            12.7,
            12.8,
            13.0,
            13.2,
            13.4,
            13.6,
            13.7,
            13.9,
            14.1,
            14.3,
            14.5,
            14.6,
            14.8,
            15.0,
            15.2,
            15.4,
            15.5,
            15.7,
            15.9,
            16.1,
            16.2,
            16.4
        ];const fronts=[78000, 88000, 104000];const rears=[66000];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-4.5 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-3.5 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-0.2 + 0.01 * rawValue[wheel], 2);
                case Position.Rear: return R(0.0 + 0.01 * rawValue[wheel], 2);
                default: return -1;
            }
        }function AntiRollBarFront(rawValue){
            return 0 + rawValue;
        }function AntiRollBarRear(rawValue){
            return 0 + rawValue;
        }function BrakeBias(rawValue){
            return R(51 + 0.3 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 300 + 100 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 10 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(10 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue + 1;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 103 + rawValue[0];
                case Position.Rear: return 101 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"porsche_718_cayman_gt4_mr":(()=>{const casters=[
            7.3,
            7.4,
            7.5,
            7.6,
            7.7,
            7.8,
            7.9,
            8.0,
            8.1,
            8.2,
            8.3,
            8.4,
            8.5,
            8.6,
            8.7,
            8.8,
            8.9,
            9.0,
            9.2,
            9.3,
            9.4,
            9.5,
            9.6,
            9.7,
            9.8,
            9.9,
            10.0,
            10.1,
            10.2
        ];const fronts=[99000, 108000, 116000, 124000];const rears=[91000, 99000, 108000, 116000, 124000];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-5.0 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-5.0 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){
            return R(-0.4 + 0.01 * rawValue[wheel], 2);
        }function AntiRollBarFront(rawValue){
            return 0 + rawValue;
        }function AntiRollBarRear(rawValue){
            return 0 + rawValue;
        }function BrakeBias(rawValue){
            return R(45 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel];
        }function BumpstopRate(rawValue,wheel){
            return 300 + 100 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 10 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(15 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 96 + rawValue[0];
                case Position.Rear: return 84 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter}})(),
"porsche_992_gt3_cup":(()=>{const casters=[14.8];const fronts=[1];const rears=[1];function Camber(wheel,rawValue){
            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-5 + 0.1 * rawValue[wheel], 2);
                case Position.Rear: return R(-4.4 + 0.1 * rawValue[wheel], 2);
                default: return -1;
            }
        }function Caster(rawValue){
            return R(casters[rawValue], 2);
        }function Toe(wheel,rawValue){

            switch (GetPosition(wheel))
            {
                case Position.Front: return R(-0.4 + 0.01 * rawValue[wheel], 2);
                case Position.Rear: return R(-0.4 + 0.01 * rawValue[wheel], 2);
                default: return -1;
            }

        }function AntiRollBarFront(rawValue){
            return rawValue;
        }function AntiRollBarRear(rawValue){
            return rawValue;
        }function BrakeBias(rawValue){
            return R(50 + 0.2 * rawValue, 2);
        }function BrakePower(rawValue){
            return 80 + rawValue;
        }function BumpstopRange(rawValue,wheel){
            return rawValue[wheel] + 1;
        }function BumpstopRate(rawValue,wheel){
            return 1 + 0 * rawValue[wheel];
        }function PreloadDifferential(rawValue){
            return 0 + rawValue * 10;
        }function SteeringRatio(rawValue){
            return R(11 + rawValue, 2);
        }function WheelRate(rawValue,wheel){
            switch (GetPosition(wheel))
            {
                case Position.Front: return fronts[rawValue[wheel]];
                case Position.Rear: return rears[rawValue[wheel]];
                default: return -1;
            }
        }function BrakeDucts(rawValue){
            return rawValue;
        }function RearWing(rawValue){
            return rawValue + 1;
        }function RideHeight(rawValue,position,trackTypeBop){
            switch (position)
            {
                case Position.Front: return 72 + rawValue[0];
                case Position.Rear: return 106 + rawValue[2];
                default: return -1;
            }
        }function Splitter(rawValue){
            return rawValue;
        }function BumpFast(rawValue,wheel){
            return rawValue[wheel] + 1;
        }function BumpSlow(rawValue,wheel){
            return rawValue[wheel] + 1;
        }function ReboundFast(rawValue,wheel){
            return rawValue[wheel] + 1;
        }function ReboundSlow(rawValue,wheel){
            return rawValue[wheel] + 1;
        }return {Camber,Caster,Toe,AntiRollBarFront,AntiRollBarRear,BrakeBias,BrakePower,BumpstopRange,BumpstopRate,PreloadDifferential,SteeringRatio,WheelRate,BrakeDucts,RearWing,RideHeight,Splitter,BumpFast,BumpSlow,ReboundFast,ReboundSlow}})(),
};
const PBASE={"amr_v8_vantage_gt3": 20.3, "audi_r8_lms_evo_ii": 20.3, "bentley_continental_gt3_2018": 20.3, "bmw_m4_gt3": 20.3, "ferrari_296_gt3": 20.3, "ferrari_488_gt3_evo": 20.3, "ford_mustang_gt3": 20.3, "honda_nsx_gt3_evo": 20.3, "lamborghini_huracan_gt3_evo2": 20.3, "lexus_rc_f_gt3": 20.3, "mclaren_720s_gt3_evo": 20.3, "mercedes_amg_gt3_evo": 20.3, "nissan_gt_r_gt3_2018": 20.3, "porsche_992_gt3_r": 20.3, "alpine_a110_gt4": 17.0, "amr_v8_vantage_gt4": 17.0, "audi_r8_gt4": 17.0, "bmw_m4_gt4": 17.0, "chevrolet_camaro_gt4r": 17.0, "ginetta_g55_gt4": 17.0, "mclaren_570s_gt4": 17.0, "mercedes_amg_gt4": 17.0, "porsche_718_cayman_gt4_mr": 17.0, "porsche_992_gt3_cup": 20.3};
