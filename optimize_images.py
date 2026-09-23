import os
from PIL import Image

def optimize_images():
    base_dir = os.getcwd()
    output_base = os.path.join(base_dir, 'optimized')
    
    # 1. 모든 프로젝트 폴더와 파일명 접두사 매핑
    project_map = {
        'volvo': 'volvo',
        'interior': 'interior',
        'vizcomworks': 'vizcomworks',
        '캐릭터디자인': 'character',
        '과외 및 강의': 'lecture',
        'gangnam': 'gangnam',
        'BMW': 'bmw',
        '디오퍼스': 'opus',
        '퀀텀': 'quantum',
        '패션': 'fashion',
        '메디힐': 'mediheal',
        '필라테스 모빌리티': 'pilates'
    }
    
    if not os.path.exists(output_base):
        os.makedirs(output_base)
        print(f"Created folder: {output_base}")
        
    for folder_name, prefix in project_map.items():
        project_dir = os.path.join(base_dir, folder_name)
        output_project_dir = os.path.join(output_base, folder_name)
        
        if not os.path.exists(project_dir):
            # 대소문자 문제 방지를 위해 한 번 더 확인
            project_dir = os.path.join(base_dir, folder_name.lower())
            if not os.path.exists(project_dir):
                print(f"Skipping {folder_name}: Folder not found")
                continue
            
        if not os.path.exists(output_project_dir):
            os.makedirs(output_project_dir)
            
        # 이미지 파일 리스트 확보
        files = sorted([f for f in os.listdir(project_dir) if f.lower().endswith(('.png', '.jpg', '.jpeg', '.webp'))])
        
        if not files:
            print(f"No images found in {folder_name}")
            continue

        print(f"\nProcessing folder: {folder_name} ({len(files)} files)")
        
        for idx, filename in enumerate(files, 1):
            input_path = os.path.join(project_dir, filename)
            output_filename = f"{prefix}_{idx:02d}.webp"
            output_path = os.path.join(output_project_dir, output_filename)
            
            try:
                with Image.open(input_path) as img:
                    # 1. 리사이징 (폭 2000px 초과 시)
                    if img.width > 2000:
                        ratio = 2000 / float(img.width)
                        new_height = int(float(img.height) * ratio)
                        img = img.resize((2000, new_height), Image.Resampling.LANCZOS)
                    
                    # 2. RGB 변환 (투명도 있는 PNG 대응)
                    if img.mode in ("RGBA", "P"):
                        background = Image.new("RGB", img.size, (255, 255, 255))
                        if img.mode == "RGBA":
                            background.paste(img, mask=img.split()[3])
                        else:
                            background.paste(img)
                        img = background
                        
                    # 3. WebP 저장 (품질 80, 압축 최적화)
                    img.save(output_path, "WEBP", quality=80, method=6)
                    
                print(f"  [OK] {filename} -> {output_filename}")
            except Exception as e:
                print(f"  [Error] {filename}: {e}")

if __name__ == "__main__":
    try:
        from PIL import Image
    except ImportError:
        print("\n[오류] Pillow 라이브러리가 없습니다. 'pip install Pillow' 명령어를 먼저 실행해 주세요.")
        exit(1)
        
    optimize_images()
    print("\n==================================================")
    print("최적화 완료! 이제 다시 사이트를 확인해 보세요.")
    print("==================================================")
